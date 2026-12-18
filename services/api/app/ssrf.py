import ipaddress
import re
import socket
from collections.abc import Callable
from typing import Any

HOSTNAME_RE = re.compile(r"^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$")

BLOCKED_SUFFIXES = (".local", ".internal", ".localhost", ".arpa", ".lan", ".home")


def is_ip_globally_routable(ip_str: str) -> bool:
    """Return True only if IP is public/globally routable (blocks loopback, private, link-local, metadata)."""
    addr = ipaddress.ip_address(ip_str)
    if (
        addr.is_private
        or addr.is_loopback
        or addr.is_link_local
        or addr.is_multicast
        or addr.is_reserved
        or addr.is_unspecified
    ):
        return False
    # Explicit cloud metadata IPv4 check (169.254.169.254 is link-local, double-guarded)
    if ip_str == "169.254.169.254":
        return False
    return True


def validate_scan_hostname(raw_hostname: str) -> str:
    """Validate hostname format and reject IP literals and internal suffixes."""
    hostname = raw_hostname.strip().lower().rstrip(".")
    if not hostname:
        raise ValueError("Hostname is required.")

    # Reject raw IPv4 / IPv6 literals
    try:
        ipaddress.ip_address(hostname.strip("[]"))
        raise ValueError("Direct IP addresses are not permitted; provide a verified domain name.")
    except ValueError as exc:
        if "Direct IP addresses" in str(exc):
            raise

    if hostname == "localhost" or any(hostname.endswith(suffix) for suffix in BLOCKED_SUFFIXES):
        raise ValueError("Internal or reserved hostnames are not permitted.")

    if not HOSTNAME_RE.match(hostname):
        raise ValueError("Invalid domain hostname format.")

    return hostname


def resolve_and_validate_hostname(
    hostname: str,
    resolver: Callable[..., Any] = socket.getaddrinfo,
) -> list[str]:
    """Resolve DNS and reject if any resolved address is private, loopback, link-local, or metadata."""
    clean = validate_scan_hostname(hostname)
    records = resolver(clean, None)
    ips: list[str] = []
    for record in records:
        sockaddr = record[4]
        ip_str = str(sockaddr[0])
        if not is_ip_globally_routable(ip_str):
            raise ValueError(f"Resolved address {ip_str} is in a restricted/non-routable range.")
        if ip_str not in ips:
            ips.append(ip_str)
    if not ips:
        raise ValueError("Hostname did not resolve to any routable address.")
    return ips
