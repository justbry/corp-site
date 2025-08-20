import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage  } from 'formik';
import {sendGTMEvent} from '@next/third-parties/google'
import { z } from 'zod';
import { getFormspreeEndpoint } from '@/constants/formspreeConfig';

const InputBox = ({ labelTitle, type, name, placeholder, errorMessage }) => {
    return (
        <>
            <label
                htmlFor={name}
                className="mb-2 block text-base font-medium text-white"
            >
                {labelTitle}
            </label>
            <Field
                type={type}
                name={name}
                placeholder={placeholder}
                className="w-full rounded-md border border-stroke bg-transparent px-5 py-2.5 text-base font-medium text-white outline-none focus:border-rh-blue-100 "
            />
            <ErrorMessage name={name} component="div" className="error-message text-rh-red-200" />
        </>
    );
};

const formSchema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    mobile: z.string().optional(),
    acceptedPrivacyPolicy: z.boolean().optional(),
    acceptedTermsOfService: z.boolean().optional(),
});

export default function ContentGateForm({
    title,
    hsFormId,
    submitButtonText,
    onFormSubmittedText,
    showPrivacyPolicy = true,
    showTermsOfService = false,
    actionText = "registering",
    collectMobile = false,
    showBookMeeting = true,
    onSubmitAction = {
        type: 'default',
        config: {}
    },
    children
}) {
    const [formSubmitted, setFormSubmitted] = useState(false);

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            sendGTMEvent({ event: 'generate_lead' });

            // Store submission in localStorage
            localStorage.setItem(hsFormId, 'true');
            
            // Set form as submitted in state
            setFormSubmitted(true);
            
            // Get Formspree endpoint
            const formspreeEndpoint = getFormspreeEndpoint();

            // Submit form to Formspree
            const response = await fetch(formspreeEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...values,
                    formId: hsFormId,
                    timestamp: new Date().toISOString(),
                    source: window.location.href
                })
            });

            if (!response.ok) {
                throw new Error(`Formspree submission failed: ${response.status}`);
            }
            
            // Prepare redirect function that will be called after form submission
            const redirectAfterSubmission = () => {
                if (onSubmitAction?.type === 'typeform') {
                    const typeformUrl = buildTypeformUrl(onSubmitAction.config, values);
                    
                    if (onSubmitAction.config.openInNewTab) {
                        if (!typeformUrl) {
                            return;
                        }
                        const newWindow = window.open(typeformUrl, '_blank');
                        if (!newWindow) {
                            window.location.href = typeformUrl;
                        }
                    } else {
                        window.location.href = typeformUrl;
                    }
                } else if (onSubmitAction?.type === 'redirect') {
                    const redirectUrl = onSubmitAction.config.url;
                    
                    if (onSubmitAction.config.openInNewTab) {
                        const newWindow = window.open(redirectUrl, '_blank');
                        if (!newWindow) {
                            window.location.href = redirectUrl;
                        }
                    } else {
                        window.location.href = redirectUrl;
                    }
                } else if (onSubmitAction?.type === 'display_text') {
                    // For display_text, we don't redirect - just keep the form in submitted state
                    // The text message is shown in the formSubmitted state UI
                    return;
                }
            };
            
            // Give Formspree a moment to process, then redirect
            setTimeout(() => {
                redirectAfterSubmission();
            }, 1000);
            
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const buildTypeformUrl = (config, values) => {
        let url = new URL(config.url);
        
        // Add mapped parameters
        if (config.paramMapping) {
            Object.entries(config.paramMapping).forEach(([formKey, typeformKey]) => {
                if (values[formKey]) {
                    url.searchParams.append(typeformKey, values[formKey]);
                }
            });
        }

        // Add static parameters
        if (config.staticParams) {
            Object.entries(config.staticParams).forEach(([key, value]) => {
                url.searchParams.append(key, value);
            });
        }

        return url.toString();
    };

    const initialValues = {
        firstName: "",
        lastName: "",
        email: "",
        ...(collectMobile ? { mobile: "" } : {})
    };

    return (
        <div className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
            {formSubmitted ? (
                <div className="text-justify">
                    <h2 className="mb-4 text-2xl font-bold text-white">Thank you!</h2>
                    <p className="mb-4 text-white">
                        {onSubmitAction?.type === 'display_text' && onSubmitAction?.config?.text 
                            ? onSubmitAction.config.text 
                            : onFormSubmittedText} 
                    </p>
                    {showBookMeeting && (
                        <>
                            <p className="mb-4 text-white">
                                If you like to schedule a 1-on-1 conversation with Relay Hawk's founder, click the button below.
                            </p>
                            <a 
                                href="https://savvycal.com/justinmassey/chat-with-justin"
                                className="inline-block rounded-md bg-white px-4 py-2 text-rh-blue-900 hover:bg-rh-blue-100"
                            >
                                Book a meeting with the founder
                            </a>
                        </>
                    )}
                </div>
            ) : (
                <>
                    <h2 className="mb-2 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                        {title}
                    </h2>
                    {children}
                    <Formik
                        initialValues={initialValues}
                        validate={(values) => {
                            try {
                                formSchema.parse(values);
                            } catch (error) {
                                return error.formErrors.fieldErrors;
                            }
                        }}
                        onSubmit={onSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form>
                                <div className="-mx-2 flex flex-wrap">
                                    <div className="w-full px-2">
                                        <div className="mb-4">
                                            <InputBox
                                                labelTitle="First name"
                                                type="text"
                                                name="firstName"
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                    <div className="w-full px-2">
                                        <div className="mb-4">
                                            <InputBox
                                                labelTitle="Last name"
                                                type="text"
                                                name="lastName"
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                    <div className="w-full px-2">
                                        <div className="mb-4">
                                            <InputBox
                                                labelTitle="Email address"
                                                type="email"
                                                name="email"
                                                placeholder=""
                                            />
                                        </div>
                                    </div>
                                    {collectMobile && (
                                        <div className="w-full px-2">
                                            <div className="mb-4">
                                                <InputBox
                                                    labelTitle="Mobile number"
                                                    type="tel"
                                                    name="mobile"
                                                    placeholder="999-888-7777"
                                                />
                                            </div>
                                        </div>
                                    )}
                                    <div className="w-full px-2 flex flex-col gap-16px">
                                        <button
                                            type="submit"
                                            className="flex gap-4px w-full items-center justify-center rounded-md bg-white px-3 py-3 text-sm font-medium text-rh-blue-900 hover:bg-rh-blue-100"
                                        >
                                            {submitButtonText}
                                        </button>
                                        {(showPrivacyPolicy || showTermsOfService) && (
                                            <div className="text-sm text-white text-center">
                                                By {actionText}, you agree to Relay Hawk's{' '}
                                                {showPrivacyPolicy && (
                                                    <a className="underline" href="/legal/privacy-policy">
                                                        Privacy Policy
                                                    </a>
                                                )}
                                                {showPrivacyPolicy && showTermsOfService && ' and '}
                                                {showTermsOfService && (
                                                    <a className="underline" href="/legal/terms-of-service">
                                                        Terms of Service
                                                    </a>
                                                )}
                                                .
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </>
            )}
        </div>
    );
}
