from pydantic import BaseModel
from typing import List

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


# WEEK 3

class ChatRequest(BaseModel):
    message: str


class ChatResponse(BaseModel):
    response: str


class QARequest(BaseModel):
    question: str


class QAResponse(BaseModel):
    question: str
    answer: str
class AgentRequest(BaseModel):
    message: str


class AgentResponse(BaseModel):
    response: str
    trace: List[str]