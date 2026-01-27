from fastapi import APIRouter, HTTPException, Depends
from models import (
    AIQAssessmentSubmission,
    AIQAssessmentCreate,
    MasterclassRegistration,
    MasterclassRegistrationCreate,
    NewsletterSubscription,
    NewsletterSubscriptionCreate
)
from motor.motor_asyncio import AsyncIOMotorDatabase
from typing import List
import os

router = APIRouter()

# This will be set from server.py
db: AsyncIOMotorDatabase = None

def get_db():
    return db

# AIQ Assessment Endpoints
@router.post("/aiq-assessment", response_model=AIQAssessmentSubmission)
async def submit_aiq_assessment(assessment: AIQAssessmentCreate):
    """Submit AIQ assessment form"""
    assessment_obj = AIQAssessmentSubmission(**assessment.dict())
    await get_db().aiq_assessments.insert_one(assessment_obj.dict())
    return assessment_obj

@router.get("/aiq-assessments", response_model=List[AIQAssessmentSubmission])
async def get_aiq_assessments():
    """Get all AIQ assessment submissions"""
    assessments = await get_db().aiq_assessments.find().to_list(1000)
    return [AIQAssessmentSubmission(**assessment) for assessment in assessments]

# Masterclass Registration Endpoints
@router.post("/masterclass-registration", response_model=MasterclassRegistration)
async def register_masterclass(registration: MasterclassRegistrationCreate):
    """Register for a masterclass (₹99)"""
    registration_obj = MasterclassRegistration(**registration.dict())
    await get_db().masterclass_registrations.insert_one(registration_obj.dict())
    return registration_obj

@router.get("/masterclass-registrations", response_model=List[MasterclassRegistration])
async def get_masterclass_registrations():
    """Get all masterclass registrations"""
    registrations = await get_db().masterclass_registrations.find().to_list(1000)
    return [MasterclassRegistration(**registration) for registration in registrations]

# Newsletter Subscription Endpoints
@router.post("/newsletter-subscribe", response_model=NewsletterSubscription)
async def subscribe_newsletter(subscription: NewsletterSubscriptionCreate):
    """Subscribe to newsletter"""
    # Check if email already exists
    existing = await get_db().newsletter_subscriptions.find_one({"email": subscription.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already subscribed")
    
    subscription_obj = NewsletterSubscription(**subscription.dict())
    await get_db().newsletter_subscriptions.insert_one(subscription_obj.dict())
    return subscription_obj

@router.get("/newsletter-subscriptions", response_model=List[NewsletterSubscription])
async def get_newsletter_subscriptions():
    """Get all newsletter subscriptions"""
    subscriptions = await get_db().newsletter_subscriptions.find().to_list(1000)
    return [NewsletterSubscription(**subscription) for subscription in subscriptions]
