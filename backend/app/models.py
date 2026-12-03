from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Boolean, DateTime, Text


from app.database import Base


class ProjectInquiry(Base):
    __tablename__ = "project_inquiries"

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(120), nullable=False)
    email = Column(String(254), nullable=False)
    company = Column(String(200), nullable=True, default="")
    services = Column(String(500), nullable=False)
    budget = Column(String(50), nullable=False)
    timeline = Column(String(50), nullable=False)
    message = Column(Text, nullable=False)
    consent = Column(Boolean, nullable=False, default=False)
    privacy_version = Column(String(20), nullable=False)
    website = Column(String(500), nullable=True, default="")
    created_at = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))
