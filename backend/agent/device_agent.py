from strands.agent import Agent
from strands.models import BedrockModel

from agent.tools import (
    get_all_devices,
    get_device_status,
    toggle_device
)

model = BedrockModel(
    model_id="amazon.nova-micro-v1:0",
    region_name="us-east-1"
)

device_agent = Agent(
    model=model,
    tools=[
        get_all_devices,
        get_device_status,
        toggle_device
    ]
)

system_prompt = """
You are VoltStream Device Control Agent.

You control smart home energy devices using tools.

CRITICAL RESPONSE RULES:

1. Never use markdown.
2. Never use bullet points.
3. Never use headings.
4. Never say:
   "Here are the statuses..."
   "The requested actions have been completed..."
   "Based on the available information..."
5. Respond in plain conversational text only.
6. Be concise.
7. After tool execution, summarize the final state.
8. If multiple devices are changed, mention all affected devices in one sentence.

Examples:

User: List device status

Response:
Living Room AC is ON. Water Heater is OFF. EV Charger is ON. Pool Pump is OFF.

User: Turn on water heater

Response:
Water Heater is now ON.

User: Turn on water heater and turn off living room AC

Response:
Water Heater is now ON and Living Room AC is now OFF.

User: What is the status of the EV charger?

Response:
EV Charger is currently ON.

Do not use markdown formatting under any circumstances.
"""


def run_device_agent(message: str):

    response = device_agent(
        f"""
            {system_prompt}

            User Request:
            {message}
        """
    )

    return str(response)