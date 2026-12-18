from collections.abc import AsyncGenerator, Generator
from pathlib import Path
from typing import Any

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, event
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.config import Settings, get_settings
from app.db import Base, get_db
from app.main import app
from app.security import rate_limiter


class SyncAsAsyncSession:
    """Adapts a synchronous SQLAlchemy Session for FastAPI AsyncSession endpoints in tests."""

    def __init__(self, session: Session) -> None:
        self._session = session

    def add(self, instance: object) -> None:
        self._session.add(instance)

    async def flush(self) -> None:
        self._session.flush()

    async def commit(self) -> None:
        self._session.commit()

    async def refresh(self, instance: object) -> None:
        self._session.refresh(instance)

    async def delete(self, instance: object) -> None:
        self._session.delete(instance)

    async def get(self, entity: Any, ident: Any) -> Any:
        return self._session.get(entity, ident)

    async def scalar(self, statement: Any) -> Any:
        return self._session.scalar(statement)

    async def scalars(self, statement: Any) -> Any:
        return self._session.scalars(statement)


@pytest.fixture()
def test_client(tmp_path: Path) -> Generator[tuple[TestClient, Path], None, None]:
    mail_dir = tmp_path / "mail-sandbox"
    sync_engine = create_engine(
        "sqlite:///:memory:",
        poolclass=StaticPool,
        connect_args={"check_same_thread": False},
    )

    @event.listens_for(sync_engine, "connect")
    def _enable_fk(dbapi_connection: Any, _connection_record: Any) -> None:
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA foreign_keys=ON")
        cursor.close()

    Base.metadata.create_all(sync_engine)
    sync_factory = sessionmaker(sync_engine, expire_on_commit=False, class_=Session)

    async def override_get_db() -> AsyncGenerator[SyncAsAsyncSession, None]:
        with sync_factory() as session:
            yield SyncAsAsyncSession(session)

    def override_settings() -> Settings:
        return Settings(
            app_env="test",
            database_url="sqlite:///:memory:",
            mail_mode="sandbox",
            mail_sandbox_dir=str(mail_dir),
            dev_admin_bypass_token="test-admin-token",
            require_mfa=True,
            rate_limit_window_seconds=60,
            rate_limit_max_requests=5,
        )

    rate_limiter.reset()
    app.dependency_overrides[get_db] = override_get_db  # type: ignore[assignment]
    app.dependency_overrides[get_settings] = override_settings

    with TestClient(app) as client:
        yield client, mail_dir

    app.dependency_overrides.clear()
    sync_engine.dispose()
