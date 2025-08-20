import { useState } from 'react';
import ContentGateForm from './ContentGateForm';
import { PlayCircleOutline } from '@mui/icons-material';

export default function WebinarForm({ 
    webinarName, 
    hsFormId, 
    isFutureEvent, 
    eventDate,
    onFormSubmitted 
}) {
    const [formSubmitted, setFormSubmitted] = useState(false);

    if (formSubmitted) {
        return (
            <div className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                <div className="text-justify">
                    <h2 className="mb-4 text-2xl font-bold text-white">Thank you for registering!</h2>
                    <p className="mb-4 text-white">
                        You will receive an email with a calendar invite. If you like to have a 1-on-1 conversation about security with Relay Hawk's founder, click the button below.
                    </p>
                    <a 
                        href="https://savvycal.com/justinmassey/chat-with-justin"
                        className="inline-block rounded-md bg-white px-4 py-2 text-rh-blue-900 hover:bg-rh-blue-100"
                    >
                        Book a meeting with the founder
                    </a>
                </div>
            </div>
        );
    }

    return (
        <ContentGateForm
            title={isFutureEvent ? "Register for the webinar" : "Watch the webinar now"}
            hsFormId={hsFormId}
            submitButtonText={
                isFutureEvent ? (
                    "Register now"
                ) : (
                    <>
                        <PlayCircleOutline />
                        Watch now
                    </>
                )
            }
            onFormSubmitted={(values) => {
                setFormSubmitted(true);
                if (onFormSubmitted) {
                    onFormSubmitted(values);
                }
            }}
        >
            {isFutureEvent && eventDate && (
                <p className="mb-8 text-base font-medium text-white">
                    {eventDate}
                </p>
            )}
        </ContentGateForm>
    );
} 