from typing import Any
import torch
import io
from PIL import Image
from torchvision import transforms

def validate_image_file(file: bytes) -> bool:
    """
    Validates that the file is a valid CT scan image (e.g., DICOM or NIFTI or standard image).
    """
    try:
        Image.open(io.BytesIO(file)).verify()
        return True
    except Exception:
        return False

def preprocess_image(file: bytes) -> torch.Tensor:
    """
    Preprocesses image for model consumption.
    """
    image = Image.open(io.BytesIO(file)).convert("L")  # Convert to grayscale
    transform = transforms.Compose([
        transforms.Resize((224, 224)),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.5], std=[0.5])
    ])
    tensor = transform(image)
    # The TripleHybrid model expects (B, C, D, H, W)
    tensor = tensor.unsqueeze(0).unsqueeze(2)
    device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
    return tensor.to(device)
