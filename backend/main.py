from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from mangum import Mangum
import routes

app = FastAPI(
    title="VoltStream API",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routes
app.include_router(routes.router)


@app.get("/")
async def root():
    return {
        "message": "VoltStream API is running on AWS Lambda"
    }


# Lambda handler
handler = Mangum(app)