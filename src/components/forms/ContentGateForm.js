import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage  } from 'formik';
import {sendGTMEvent} from '@next/third-parties/google'
import { z } from 'zod';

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

const getValidationSchema = (collectMobile) => {
    const baseSchema = {
        firstName: z.string().nonempty('First Name is required'),
        lastName: z.string().nonempty('Last Name is required'),
        email: z.string().email('Invalid email').nonempty('Email is required'),
    };

    if (collectMobile) {
        baseSchema.mobile = z.string()
            .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format')
            .optional()
            .or(z.literal(''));
    }

    return z.object(baseSchema);
};

export default function ContentGateForm({
    title,
    hsFormId,
    submitButtonText,
    onFormSubmittedText,
    showPrivacyPolicy = true,
    showTermsOfService = false,
    actionText = "registering",
    collectMobile = false,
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

            localStorage.setItem(hsFormId, 'true');
            
            switch (onSubmitAction.type) {
                case 'typeform': {
                    const dynamicParams = Object.entries(onSubmitAction.config.paramMapping)
                        .map(([formField, paramName]) => 
                            `${paramName}=${encodeURIComponent(values[formField] || '')}`);
                    
                    const staticParams = onSubmitAction.config.staticParams 
                        ? Object.entries(onSubmitAction.config.staticParams)
                            .map(([key, value]) => `${key}=${encodeURIComponent(value)}`)
                        : [];
                    
                    const allParams = [...dynamicParams, ...staticParams].join('&');
                    window.location.href = `${onSubmitAction.config.url}#${allParams}`;
                    break;
                }
                default:
                    setFormSubmitted(true);
            }
            
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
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
                        {onFormSubmittedText} 
                    </p>
                    <p className="mb-4 text-white">
                        If you like to schedule a 1-on-1 conversation with Relay Hawk's founder, click the button below.
                    </p>
                    <a 
                        href="https://meetings.hubspot.com/justin-massey"
                        className="inline-block rounded-md bg-white px-4 py-2 text-rh-blue-900 hover:bg-rh-blue-100"
                    >
                        Book a meeting with the founder
                    </a>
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
                                getValidationSchema(collectMobile).parse(values);
                            } catch (error) {
                                return error.formErrors.fieldErrors;
                            }
                        }}
                        onSubmit={onSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form className={hsFormId}>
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
