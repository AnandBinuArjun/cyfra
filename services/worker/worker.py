"""CYFRA Phase 2-4 background worker for evidence quarantine and restricted scan jobs."""

import hashlib
import json
from typing import Any

from app.ssrf import resolve_and_validate_hostname


def inspect_quarantined_evidence(content: bytes, expected_sha256: str) -> dict[str, Any]:
    """Verify SHA-256 integrity and basic executable signature rejection without executing content."""
    actual_sha256 = hashlib.sha256(content).hexdigest()
    if actual_sha256 != expected_sha256.lower():
        return {"status": "rejected", "reason": "checksum_mismatch"}

    # Reject PE/ELF/script executable headers
    if content.startswith((b"MZ", b"\x7fELF", b"#!")):
        return {"status": "rejected", "reason": "executable_payload_blocked"}

    return {"status": "verified", "sha256": actual_sha256}


def execute_restricted_scan_dry_run(
    hostname: str,
    scope: str,
    resolver: Any = None,
) -> dict[str, Any]:
    """Validate target DNS/IP against SSRF rules before running a passive-only local fixture check."""
    if resolver is not None:
        resolved_ips = resolve_and_validate_hostname(hostname, resolver=resolver)
    else:
        resolved_ips = resolve_and_validate_hostname(hostname)

    return {
        "hostname": hostname,
        "scope": scope,
        "resolved_ips": resolved_ips,
        "status": "completed",
        "findings": json.dumps(
            [
                {
                    "check": "passive_boundary_check",
                    "status": "pass",
                    "detail": "Validated globally routable target only; no private/metadata egress.",
                }
            ]
        ),
    }
