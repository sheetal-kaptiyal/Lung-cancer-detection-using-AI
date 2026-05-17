import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/v1';

export interface MetricsResponse {
    precision: number;
    recall: number;
    f1_score: number;
    accuracy?: number;
    auc_score?: number;

    confusion_matrix: {
        true_positive: number;
        true_negative: number;
        false_positive: number;
        false_negative: number;
    };
}

export const getMetrics = async (): Promise<MetricsResponse> => {

    try {

        console.log('Fetching metrics from backend...');

        const response = await axios.get<MetricsResponse>(
            `${API_URL}/model-metrics`
        );

        console.log('Metrics API Response:', response.data);

        return response.data;

    } catch (error) {

        console.error('Metrics API Error:', error);

        throw error;
    }
};