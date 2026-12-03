from urllib.parse import parse_qsl, urlencode, urlsplit, urlunsplit

from sqlalchemy.ext.asyncio import async_sessionmaker, create_async_engine, AsyncSession
from sqlalchemy.orm import DeclarativeBase
from sqlalchemy.pool import NullPool

from app.config import settings

# libpq options that asyncpg does not accept as URL parameters.
_LIBPQ_ONLY = {"sslmode", "channel_binding"}


def engine_options(url: str) -> tuple[str, dict]:
    """Turn a DATABASE_URL into (SQLAlchemy URL, create_async_engine kwargs).

    Neon (and Vercel's Neon integration) hands out libpq-style URLs such as
    postgresql://user:pass@ep-x-pooler.neon.tech/db?sslmode=require. asyncpg
    needs the +asyncpg driver, TLS passed as a connect arg, and no prepared
    statement cache when going through Neon's PgBouncer pooler.
    """
    parts = urlsplit(url)
    if parts.scheme not in ("postgres", "postgresql", "postgresql+asyncpg"):
        return url, {}

    params = dict(parse_qsl(parts.query))
    sslmode = params.get("sslmode")
    query = urlencode({k: v for k, v in params.items() if k not in _LIBPQ_ONLY})
    clean = urlunsplit(("postgresql+asyncpg", parts.netloc, parts.path, query, parts.fragment))

    connect_args: dict = {"statement_cache_size": 0}
    if sslmode and sslmode != "disable":
        connect_args["ssl"] = "require"
    # Serverless functions freeze between requests; let Neon's pooler hold the
    # connections instead of keeping a pool inside each function instance.
    return clean, {"connect_args": connect_args, "poolclass": NullPool}


_url, _options = engine_options(settings.database_url)
engine = create_async_engine(_url, echo=False, **_options)
async_session = async_sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


async def get_db():
    async with async_session() as session:
        yield session
