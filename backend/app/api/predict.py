from fastapi import APIRouter, UploadFile, File, Form
import os
import uuid

from app.core.inference import predict_nifti

router = APIRouter()

# Folder to save uploaded CT scans
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/predict")
async def predict(
    external_ref: str = Form(...),
    model_type: str = Form("cnn_rnn"),
    file: UploadFile = File(...)
):

    # Generate unique filename
    filename = f"{uuid.uuid4()}.nii.gz"

    # Save path
    file_path = os.path.join(
        UPLOAD_DIR,
        filename
    )

    # Save uploaded NIfTI file
    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    # Run REAL AI prediction
    result = predict_nifti(file_path, file.filename)

    # Return response
    return {

        "id": str(uuid.uuid4()),

        "external_ref": external_ref,

        "model_type": model_type,

        "prediction_status": "SUCCESS",

        "binary_result": result["prediction"],

        "binary_confidence": result["confidence"],

        "risk_level": result["risk_level"],

        "saved_file": filename,

        "recommendation":
            "AI analysis completed successfully."
    }


@router.post("/predict-with-explain")
async def predict_with_explain(
    external_ref: str = Form(...),
    model_type: str = Form("cnn_rnn"),
    file: UploadFile = File(...)
):

    return await predict(
        external_ref,
        model_type,
        file
    )