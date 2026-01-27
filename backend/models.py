from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
import uuid

# AIQ Assessment Model
class AIQAssessmentSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    current_role: Optional[str] = None
    experience_level: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    status: str = "pending"

class AIQAssessmentCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    current_role: Optional[str] = None
    experience_level: Optional[str] = None

# Masterclass Registration Model
class MasterclassRegistration(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    masterclass_id: str
    masterclass_title: str
    payment_status: str = "pending"
    payment_amount: float = 99.0
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class MasterclassRegistrationCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str
    masterclass_id: str
    masterclass_title: str

# Newsletter Subscription Model
class NewsletterSubscription(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    subscribed_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "active"
    source_page: Optional[str] = "learn"

class NewsletterSubscriptionCreate(BaseModel):
    email: EmailStr
    source_page: Optional[str] = "learn"
