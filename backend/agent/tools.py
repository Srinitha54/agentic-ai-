from strands.tools import tool

import mock_data


@tool
def get_all_devices():
    """
    Get all smart devices and their current status.
    """
    return mock_data.MOCK_DEVICES


@tool
def get_device_status(device_id: str):
    """
    Get status of a device using its device id.
    """

    for device in mock_data.MOCK_DEVICES:

        if device["id"] == device_id:
            return device

    return {
        "error": "Device not found"
    }


@tool
def toggle_device(
    device_id: str,
    state: bool
):
    """
    Turn a device ON or OFF.

    state=True  -> ON
    state=False -> OFF
    """

    for device in mock_data.MOCK_DEVICES:

        if device["id"] == device_id:

            device["is_on"] = state

            if state:

                if device["type"] == "HVAC":
                    device["power_draw_w"] = 1500

                elif device["type"] == "Vehicle":
                    device["power_draw_w"] = 7000

                else:
                    device["power_draw_w"] = 500

            else:
                device["power_draw_w"] = 0

            return {
                "success": True,
                "device": device
            }

    return {
        "success": False,
        "message": "Device not found"
    }