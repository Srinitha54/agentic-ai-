from datetime import datetime, timedelta

# Mock Live Data
MOCK_LIVE_DATA = {
    "grid_draw_kw": 1.2,
    "solar_generation_kw": 3.5,
    "net_usage_kw": -2.3  # Negative means sending to grid
}

# Mock Analytics Data
def generate_history(period: str):
    data = []
    now = datetime.now()
    points = 24 if period == "daily" else (7 if period == "weekly" else 30)
    step = timedelta(hours=1) if period == "daily" else timedelta(days=1)
    
    for i in range(points):
        ts = now - (points - i - 1) * step
        format_str = "%H:00" if period == "daily" else "%Y-%m-%d"
        
        # some pseudo-random values
        solar = max(0, 5.0 * (1 - abs((ts.hour - 12) / 6))) if period == "daily" else 15.0 + (i % 5)
        grid = 2.0 + (i % 3)
        
        data.append({
            "timestamp": ts.strftime(format_str),
            "grid_usage": round(grid, 2),
            "solar_generation": round(solar, 2)
        })
    return data

# Mock Devices
MOCK_DEVICES = [
    {"id": "d1", "name": "Living Room AC", "type": "HVAC", "is_on": True, "power_draw_w": 1200},
    {"id": "d2", "name": "Water Heater", "type": "Appliance", "is_on": False, "power_draw_w": 0},
    {"id": "d3", "name": "EV Charger", "type": "Vehicle", "is_on": True, "power_draw_w": 7000},
    {"id": "d4", "name": "Pool Pump", "type": "Appliance", "is_on": False, "power_draw_w": 0},
]

# Mock Billing
MOCK_BILLING = {
    "current_balance": 45.20,
    "projected_bill": 85.50,
    "budget_limit": 100.00
}
