/**
 * Validation Utilities
 * 
 * Input validation for medical data.
 */

const ALLOWED_IMAGE_TYPES = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/dicom'
];

const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

/**
 * Validate image / medical scan upload
 */
export const validateImageFile = (
    file: File
): { valid: boolean; error?: string } => {

    const isValidType =
        ALLOWED_IMAGE_TYPES.includes(file.type) ||

        file.name.endsWith('.dcm') ||

        file.name.endsWith('.nii') ||

        file.name.endsWith('.nii.gz');

    // Check file type
    if (!isValidType) {

        return {
            valid: false,
            error:
                'Invalid file type. Please upload JPEG, PNG, DICOM, NIfTI (.nii/.nii.gz).',
        };
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {

        return {
            valid: false,
            error:
                `File size exceeds ${MAX_FILE_SIZE / 1024 / 1024}MB limit.`,
        };
    }

    return { valid: true };
};


/**
 * Validate external reference (patient ID)
 */
export const validateExternalRef = (
    ref: string
): { valid: boolean; error?: string } => {

    if (!ref || ref.trim().length === 0) {

        return {
            valid: false,
            error: 'Patient ID is required.',
        };
    }

    if (ref.length > 64) {

        return {
            valid: false,
            error:
                'Patient ID must be 64 characters or less.',
        };
    }

    return { valid: true };
};