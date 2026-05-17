import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api/v1';

export const usePrediction = () => {

    const mutation = useMutation({

        mutationFn: async (data: {
            external_ref: string;
            file: File;
            model_type: string;
        }) => {

            const formData = new FormData();

            formData.append(
                'external_ref',
                data.external_ref
            );

            formData.append(
                'file',
                data.file
            );

            formData.append(
                'model_type',
                data.model_type
            );

            console.log('SENDING TO BACKEND...');

            const response = await axios.post(
                `${API_URL}/predict`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data'
                    }
                }
            );

            console.log(
                'REAL BACKEND RESPONSE:',
                response.data
            );

            // RETURN REAL RESPONSE
            return response.data;
        }
    });

    return {
        predictAsync: mutation.mutateAsync,
        isLoading: mutation.isPending,
        error: mutation.error
    };
};