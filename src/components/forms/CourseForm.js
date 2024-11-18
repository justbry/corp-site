import { useState } from 'react';
import ContentGateForm from './ContentGateForm';
import { PlayCircleOutline } from '@mui/icons-material';

export default function CourseForm({ 
    hsFormId, 
}) {
    return (
        <ContentGateForm
            title="Request more information"
            hsFormId={hsFormId}
            submitButtonText={
                <>
                    Request more information
                </>
            }
            onFormSubmittedText="You will receive an email with more information."
        >
        </ContentGateForm>
    );
} 