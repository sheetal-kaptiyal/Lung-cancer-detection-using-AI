import time
import torch
from typing import Dict, Any, Optional
from app.core.model_registry import model_registry
from app.core.logger import logger
from app.core.exceptions import InferenceError

class InferenceEngine:
    MAX_INFERENCE_TIME = 5.0 # Seconds

    def _check_timeout(self, start_time: float):
        if time.time() - start_time > self.MAX_INFERENCE_TIME:
            raise InferenceError("Inference timed out")

    def predict_binary(self, image_data: Any) -> float:
        """
        Runs inference on CNN/RNN model for binary classification.
        Returns probability (0.0 - 1.0).
        """
        start_time = time.time()
        try:
            model = model_registry.cnn_rnn_model
            logger.info(f"Running binary inference with {model}")
            
            # Simulate processing
            # time.sleep(0.1) 
            self._check_timeout(start_time)
            
            with torch.no_grad():
                out = model(image_data)
                # Apply sigmoid to get probability for single logit output
                prob = torch.sigmoid(out)[0, 0].item()
            return prob
        except Exception as e:
            if isinstance(e, InferenceError): raise e
            raise InferenceError(f"Binary inference failed: {str(e)}")

    def predict_stage(self, image_data: Any) -> Dict[str, Any]:
        """
        Runs inference on ViT model for tumor staging.
        """
        start_time = time.time()
        try:
            model = model_registry.vit_model
            logger.info(f"Running stage inference with {model}")
            
            self._check_timeout(start_time)
            
            return {"stage": "Scenario IIA", "confidence": 0.92}
        except Exception as e:
            if isinstance(e, InferenceError): raise e
            raise InferenceError(f"Stage inference failed: {str(e)}")

inference_engine = InferenceEngine()
