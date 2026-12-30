from unittest.mock import AsyncMock, patch

import httpx
import pytest
from pydantic import SecretStr

from app.config import Settings
from app.followup import queue_followup


@pytest.mark.asyncio
async def test_offline_and_routing() -> None:
    config = Settings(clickup_token=None, clickup_sales_list="", clickup_academy_list="")
    with patch("httpx.AsyncClient") as client:
        post = AsyncMock()
        client.return_value.__aenter__.return_value.post = post
        await queue_followup(config, "guard_enquiry", "receipt")
        post.assert_not_awaited()
        config.clickup_token = SecretStr("fixture")
        config.clickup_academy_list = "12345"
        await queue_followup(config, "guard_enquiry", "receipt")
        post.assert_not_awaited()
        post.return_value = httpx.Response(200, request=httpx.Request("POST", "https://example.org"))
        await queue_followup(config, "academy_waitlist", "receipt")
        assert post.await_args.args[0].endswith("/list/12345/task")
        payload = post.await_args.kwargs["json"]
        assert set(payload) == {"name", "description", "due_date", "notify_all"}
        assert "receipt" in payload["name"]
        post.side_effect = httpx.ConnectError("simulated")
        await queue_followup(config, "academy_waitlist", "receipt")
