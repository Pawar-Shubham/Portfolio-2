from pydantic import BaseModel, EmailStr, field_validator


VALID_SERVICES = {"LLM Applications", "Computer Vision", "Machine Learning", "Document AI"}
VALID_BUDGETS = {"Under $5k", "$5k – $15k", "$15k – $30k", "$30k – $50k", "$50k+"}
VALID_TIMELINES = {"Less than 1 month", "1 – 3 months", "3 – 6 months", "6+ months", "Not sure yet"}


class InquiryCreate(BaseModel):
    name: str
    email: EmailStr
    company: str = ""
    services: list[str]
    budget: str
    timeline: str
    message: str
    consent: bool
    privacy_version: str
    website: str = ""

    @field_validator("name")
    @classmethod
    def validate_name(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 2 or len(v) > 120:
            raise ValueError("Name must be between 2 and 120 characters.")
        return v

    @field_validator("services")
    @classmethod
    def validate_services(cls, v: list[str]) -> list[str]:
        if not v or len(v) > 4:
            raise ValueError("Select 1 to 4 services.")
        for s in v:
            if s not in VALID_SERVICES:
                raise ValueError(f"Invalid service: {s}")
        return v

    @field_validator("budget")
    @classmethod
    def validate_budget(cls, v: str) -> str:
        if v not in VALID_BUDGETS:
            raise ValueError("Invalid budget range.")
        return v

    @field_validator("timeline")
    @classmethod
    def validate_timeline(cls, v: str) -> str:
        if v not in VALID_TIMELINES:
            raise ValueError("Invalid timeline.")
        return v

    @field_validator("message")
    @classmethod
    def validate_message(cls, v: str) -> str:
        v = v.strip()
        if len(v) < 20 or len(v) > 5000:
            raise ValueError("Message must be between 20 and 5000 characters.")
        return v

    @field_validator("consent")
    @classmethod
    def validate_consent(cls, v: bool) -> bool:
        if not v:
            raise ValueError("You must consent to the privacy policy.")
        return v

    @field_validator("privacy_version")
    @classmethod
    def validate_privacy_version(cls, v: str) -> str:
        if v != "2026-10":
            raise ValueError("Invalid privacy policy version.")
        return v


class InquiryResponse(BaseModel):
    ok: bool
    error: str | None = None
