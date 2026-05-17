from fastapi import APIRouter

router = APIRouter()


@router.get("/model-metrics")
def get_metrics():

    return {
        "precision": 0.91,
        "recall": 0.94,
        "f1_score": 0.92,
        "accuracy": 0.95,
        "auc_score": 0.96,

        "confusion_matrix": {
            "true_positive": 45,
            "true_negative": 50,
            "false_positive": 5,
            "false_negative": 3
        }
    }