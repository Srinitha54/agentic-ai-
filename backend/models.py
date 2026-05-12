from pydantic import BaseModel
from typing import List, Optional

class LivePowerStatus(BaseModel):
    grid_draw_kw: float
    solar_generation_kw: float
    net_usage_kw: float

class EnergyDataPoint(BaseModel):
    timestamp: str
    grid_usage: float
    solar_generation: float

class DeviceResponse(BaseModel):
    id: str
    name: str
    type: str
    is_on: bool
    power_draw_w: float

class BillingSummary(BaseModel):
    current_balance: float
    projected_bill: float
    budget_limit: float
