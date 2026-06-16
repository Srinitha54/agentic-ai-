from fastapi import APIRouter, HTTPException
from typing import List

import mock_data

from models import (
    LivePowerStatus,
    EnergyDataPoint,
    DeviceResponse,
    BillingSummary,
    ChatRequest,
    ChatResponse,
    QARequest,
    QAResponse,
    AgentRequest,
    AgentResponse,
)

from services.bedrock_service import generate_response
from services.rag_service import answer_question

from agent.device_agent import run_device_agent


router = APIRouter(prefix="/api/v1")


# ----------------------------------
# DASHBOARD
# ----------------------------------

@router.get(
    "/dashboard/live",
    response_model=LivePowerStatus
)
async def get_live_dashboard():

    return mock_data.MOCK_LIVE_DATA


# ----------------------------------
# ANALYTICS
# ----------------------------------

@router.get(
    "/analytics/history",
    response_model=List[EnergyDataPoint]
)
async def get_analytics_history(
    period: str = "daily"
):

    if period not in [
        "daily",
        "weekly",
        "monthly"
    ]:
        raise HTTPException(
            status_code=400,
            detail="Invalid period"
        )

    return mock_data.generate_history(
        period
    )


# ----------------------------------
# DEVICES
# ----------------------------------

@router.get(
    "/devices",
    response_model=List[DeviceResponse]
)
async def get_devices():

    return mock_data.MOCK_DEVICES


@router.patch(
    "/devices/{device_id}",
    response_model=DeviceResponse
)
async def update_device(
    device_id: str
):

    for device in mock_data.MOCK_DEVICES:

        if device["id"] == device_id:

            device["is_on"] = (
                not device["is_on"]
            )

            if device["is_on"]:

                if device["type"] == "HVAC":
                    device["power_draw_w"] = 1500

                elif device["type"] == "Vehicle":
                    device["power_draw_w"] = 7000

                else:
                    device["power_draw_w"] = 500

            else:
                device["power_draw_w"] = 0

            return device

    raise HTTPException(
        status_code=404,
        detail="Device not found"
    )


# ----------------------------------
# BILLING
# ----------------------------------

@router.get(
    "/billing/summary",
    response_model=BillingSummary
)
async def get_billing_summary():

    return mock_data.MOCK_BILLING


# ----------------------------------
# CHAT
# ----------------------------------

@router.post(
    "/chat",
    response_model=ChatResponse
)
async def chat(
    request: ChatRequest
):

    response = generate_response(
        request.message
    )

    return {
        "response": response
    }


# ----------------------------------
# RAG QA
# ----------------------------------

@router.post(
    "/qa",
    response_model=QAResponse
)
async def qa(
    request: QARequest
):

    answer = answer_question(
        request.question
    )

    return {
        "question": request.question,
        "answer": answer
    }


# ----------------------------------
# DEVICE AGENT
# ----------------------------------

@router.post(
    "/agent",
    response_model=AgentResponse
)
async def agent_endpoint(
    request: AgentRequest
):

    response = run_device_agent(
        request.message
    )

    return {
        "response": response,
        "trace": [
            f"User: {request.message}",
            "Agent started",
            "Action completed",
            "Response generated"
        ]
    }