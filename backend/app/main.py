import logging

from fastapi import FastAPI, Depends, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import settings
from app.database import init_db, get_db
from app.models import ProjectInquiry
from app.schemas import InquiryCreate, InquiryResponse
from app.rate_limit import check_rate_limit

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
logger = logging.getLogger(__name__)

app = FastAPI(title="Shubham Pawar Portfolio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup():
    await init_db()
    logger.info("Database initialised")


@app.get("/health")
async def health():
    return {"status": "ok"}


@app.post("/api/inquiries", response_model=InquiryResponse)
async def create_inquiry(
    payload: InquiryCreate,
    request: Request,
    db: AsyncSession = Depends(get_db),
):
    client_ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "unknown")
    if "," in client_ip:
        client_ip = client_ip.split(",")[0].strip()

    ok, retry_after = check_rate_limit(client_ip)
    if not ok:
        logger.warning("Rate limit exceeded: %s", client_ip)
        raise HTTPException(
            status_code=429,
            detail=f"Too many requests. Please try again in {retry_after} seconds.",
        )

    if payload.website:
        logger.warning("Honeypot triggered: %s", client_ip)
        return InquiryResponse(ok=True)

    inquiry = ProjectInquiry(
        name=payload.name,
        email=payload.email,
        company=payload.company,
        services=",".join(payload.services),
        budget=payload.budget,
        timeline=payload.timeline,
        message=payload.message,
        consent=True,
        privacy_version="2026-10",
        website="",
    )

    db.add(inquiry)
    await db.commit()

    logger.info("Inquiry submitted: %s", payload.email)
    return InquiryResponse(ok=True)
