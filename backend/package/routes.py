from fastapi import APIRouter, HTTPException
from typing import List
from models import LivePowerStatus, EnergyDataPoint, DeviceResponse, BillingSummary
import mock_data

router = APIRouter(prefix="/api/v1")

@router.get("/dashboard/live", response_model=LivePowerStatus)
async def get_live_dashboard():
    return mock_data.MOCK_LIVE_DATA

@router.get("/analytics/history", response_model=List[EnergyDataPoint])
async def get_analytics_history(period: str = "daily"):
    if period not in ["daily", "weekly", "monthly"]:
        raise HTTPException(status_code=400, detail="Invalid period. Must be daily, weekly, or monthly.")
    return mock_data.generate_history(period)

@router.get("/devices", response_model=List[DeviceResponse])
async def get_devices():
    return mock_data.MOCK_DEVICES

@router.patch("/devices/{device_id}", response_model=DeviceResponse)
async def update_device(device_id: str):
    for device in mock_data.MOCK_DEVICES:
        if device["id"] == device_id:
            device["is_on"] = not device["is_on"]
            # Simulate power draw change
            if device["is_on"]:
                device["power_draw_w"] = 1500 if device["type"] == "HVAC" else 500
            else:
                device["power_draw_w"] = 0
            return device
    raise HTTPException(status_code=404, detail="Device not found")

@router.get("/billing/summary", response_model=BillingSummary)
async def get_billing_summary():
    return mock_data.MOCK_BILLING
