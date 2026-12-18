import time
from collections import defaultdict, deque
from dataclasses import dataclass
from typing import Annotated

import jwt
from fastapi import Depends, Header, HTTPException, Request, status
from jwt import PyJWKClient

from app.config import Settings, get_settings


class SlidingWindowRateLimiter:
    """In-memory sliding-window rate limiter per (client_ip, route_key)."""

    def __init__(self) -> None:
        self._buckets: dict[str, deque[float]] = defaultdict(deque)

    def check(self, key: str, max_requests: int, window_seconds: int) -> None:
        now = time.monotonic()
        cutoff = now - window_seconds
        bucket = self._buckets[key]
        while bucket and bucket[0] < cutoff:
            bucket.popleft()
        if len(bucket) >= max_requests:
            raise HTTPException(
                status_code=status.HTTP_429_TOO_MANY_REQUESTS,
                detail="Rate limit exceeded. Please wait before submitting again.",
            )
        bucket.append(now)

    def reset(self) -> None:
        self._buckets.clear()


rate_limiter = SlidingWindowRateLimiter()


def enforce_rate_limit(request: Request, route_key: str, settings: Settings | None = None) -> None:
    resolved = settings or get_settings()
    client_ip = request.client.host if request.client else "unknown"
    rate_limiter.check(
        key=f"{route_key}:{client_ip}",
        max_requests=resolved.rate_limit_max_requests,
        window_seconds=resolved.rate_limit_window_seconds,
    )


@dataclass(frozen=True)
class AdminPrincipal:
    actor_id: str
    role: str
    mfa_verified: bool


ALLOWED_ADMIN_ROLES = {"sales", "security_admin"}


def _decode_oidc_token(token: str, settings: Settings) -> dict[str, object]:
    if not settings.oidc_jwks_url or not settings.oidc_issuer or not settings.oidc_audience:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="OIDC provider is not configured.",
        )
    jwk_client = PyJWKClient(settings.oidc_jwks_url)
    signing_key = jwk_client.get_signing_key_from_jwt(token)
    payload: dict[str, object] = jwt.decode(
        token,
        signing_key.key,
        algorithms=["RS256", "ES256"],
        audience=settings.oidc_audience,
        issuer=settings.oidc_issuer,
    )
    return payload


def get_admin_principal(
    authorization: Annotated[str | None, Header()] = None,
    x_dev_role: Annotated[str | None, Header()] = None,
    x_dev_mfa: Annotated[str | None, Header()] = None,
    settings: Settings = Depends(get_settings),
) -> AdminPrincipal:
    """Validate admin bearer token, role, and MFA assurance."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Bearer authorization header.",
        )
    token = authorization.removeprefix("Bearer ").strip()

    # Local dev/test bypass only when explicitly configured outside production
    if (
        settings.app_env != "production"
        and settings.dev_admin_bypass_token
        and token == settings.dev_admin_bypass_token
    ):
        role = (x_dev_role or "sales").strip()
        mfa_verified = (x_dev_mfa or "false").lower() == "true"
        principal = AdminPrincipal(actor_id="dev-admin", role=role, mfa_verified=mfa_verified)
    else:
        try:
            claims = _decode_oidc_token(token, settings)
        except HTTPException:
            raise
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or expired identity token.",
            ) from exc

        sub = str(claims.get("sub") or "")
        role = str(claims.get("role") or "")
        amr = claims.get("amr")
        mfa_verified = isinstance(amr, list) and any(
            str(m) in {"mfa", "otp", "hwk", "swk"} for m in amr
        )
        if not sub:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token missing subject claim.",
            )
        principal = AdminPrincipal(actor_id=sub, role=role, mfa_verified=mfa_verified)

    if settings.require_mfa and not principal.mfa_verified:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="MFA verification is required for administrative access.",
        )
    if principal.role not in ALLOWED_ADMIN_ROLES:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Insufficient role permissions.",
        )
    return principal


def require_security_admin(
    principal: AdminPrincipal = Depends(get_admin_principal),
) -> AdminPrincipal:
    if principal.role != "security_admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Security admin role required for this operation.",
        )
    return principal
