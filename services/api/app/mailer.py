import json
import smtplib
from datetime import UTC, datetime
from email.message import EmailMessage
from pathlib import Path

from app.config import Settings


def send_acknowledgement_sandbox(
    settings: Settings,
    *,
    receipt_id: str,
    recipient_email: str,
    recipient_name: str,
    category: str,
) -> None:
    """Record acknowledgement email in local sandbox without sending real external mail."""
    if settings.mail_mode == "disabled":
        return

    subject = f"CYFRA acknowledgement ({category}) — Ref {receipt_id}"
    body = (
        f"Hello {recipient_name},\n\n"
        f"We have recorded your {category} submission.\n"
        f"Reference ID: {receipt_id}\n\n"
        "A practitioner from CYFRA will review your request and respond using "
        "your business contact details.\n"
        "Do not reply with passwords, API keys, or sensitive evidence.\n"
    )

    if settings.mail_mode == "smtp":
        # Only intended for local Mailpit or approved staging SMTP relay
        msg = EmailMessage()
        msg["Subject"] = subject
        msg["From"] = settings.mail_from_address
        msg["To"] = recipient_email
        msg.set_content(body)
        with smtplib.SMTP(settings.smtp_host, settings.smtp_port, timeout=5) as client:
            client.send_message(msg)
        return

    # Default: local file sandbox
    outbox = Path(settings.mail_sandbox_dir)
    outbox.mkdir(parents=True, exist_ok=True)
    payload = {
        "receipt_id": receipt_id,
        "to": recipient_email,
        "from": settings.mail_from_address,
        "subject": subject,
        "body": body,
        "recorded_at": datetime.now(UTC).isoformat(),
        "mode": "sandbox",
    }
    (outbox / f"{receipt_id}.json").write_text(json.dumps(payload, indent=2), encoding="utf-8")
