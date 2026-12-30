"""Optional, reference-only follow-up task after a successful database commit."""
import logging
from datetime import UTC, datetime, timedelta

import httpx

from app.config import Settings

logger = logging.getLogger(__name__)


async def queue_followup(settings: Settings, kind: str, reference: str) -> None:
    if not settings.clickup_token:
        return
    destination = {
        "guard_enquiry": settings.clickup_sales_list,
        "academy_waitlist": settings.clickup_academy_list,
        "shield_early_access": settings.clickup_product_list,
    }.get(kind)
    if not destination or not destination.isdecimal():
        return
    # Never copy free text, names, email addresses or organisation names.
    due = datetime.now(UTC) + timedelta(days=1)
    try:
        async with httpx.AsyncClient(timeout=3.0, follow_redirects=False) as client:
            response = await client.post(
                f"https://api.clickup.com/api/v2/list/{destination}/task",
                headers={"Authorization": settings.clickup_token.get_secret_value()},
                json={
                    "name": f"Review {kind.replace('_', ' ')} · {reference}",
                    "description": "Use the reference in the restricted lead inbox.",
                    "due_date": int(due.timestamp() * 1000),
                    "notify_all": False,
                },
            )
            response.raise_for_status()
    except (httpx.HTTPError, ImportError):
        # The database remains authoritative. Do not prompt duplicate submissions.
        logger.warning("ClickUp follow-up unavailable for reference %s", reference)
