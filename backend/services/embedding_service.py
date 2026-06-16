import boto3
import json

EMBED_MODEL = "amazon.titan-embed-text-v2:0"

client = boto3.client(
    "bedrock-runtime",
    region_name="us-east-1"
)


def get_embedding(text: str):

    body = json.dumps(
        {
            "inputText": text
        }
    )

    response = client.invoke_model(
        modelId=EMBED_MODEL,
        body=body
    )

    result = json.loads(
        response["body"].read()
    )

    return result["embedding"]