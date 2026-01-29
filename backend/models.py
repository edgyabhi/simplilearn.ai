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
    salesforce_synced: bool = False

class AIQAssessmentCreate(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    current_role: Optional[str] = None
    experience_level: Optional[str] = None

# Masterclass Registration Model (Updated for Razorpay)
class MasterclassRegistration(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    masterclass_id: str
    masterclass_title: str
    payment_status: str = "pending"  # pending, paid, failed
    payment_amount: float = 99.0
    razorpay_payment_id: Optional[str] = None
    razorpay_order_id: Optional[str] = None
    razorpay_signature: Optional[str] = None
    session_id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    payment_timestamp: Optional[datetime] = None
    salesforce_synced: bool = False
    email_sent: bool = False
    whatsapp_sent: bool = False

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
    salesforce_synced: bool = False

class NewsletterSubscriptionCreate(BaseModel):
    email: EmailStr
    source_page: Optional[str] = "learn"

# Razorpay Webhook Payload
class RazorpayWebhookPayload(BaseModel):
    event: str
    payload: dict
