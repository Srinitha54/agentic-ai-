import boto3

REGION = "us-east-1"
MODEL_ID = "amazon.nova-micro-v1:0"


def get_bedrock_runtime():
    return boto3.client(
        "bedrock-runtime",
        region_name=REGION
    )


def generate_response(prompt: str):

    client = get_bedrock_runtime()

    response = client.converse(
        modelId=MODEL_ID,
        messages=[
            {
                "role": "user",
                "content": [
                    {
                        "text": prompt
                    }
                ]
            }
        ],
        inferenceConfig={
            "maxTokens": 512,
            "temperature": 0.3
        }
    )

    return response["output"]["message"]["content"][0]["text"]