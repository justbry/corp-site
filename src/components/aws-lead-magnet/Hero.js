import React, {useCallback, useEffect, useRef, useState} from "react";
import Box from "@mui/material/Box";
import Button from "@/components/button";
import {useForm} from "react-hook-form";
import {useGoogleReCaptcha} from "react-google-recaptcha-v3";
import {Container} from "@/components/aws-lead-magnet/Container";
import {ErrorMessage, Field, Form, Formik} from "formik";
import {PlayCircleOutline} from "@mui/icons-material";
import {z} from "zod";
import {sendGTMEvent} from "@next/third-parties/google";

const eventRegistrationValidationSchema = z.object({
    firstName: z.string().nonempty('First Name is required'),
    lastName: z.string().nonempty('Last Name is required'),
    email: z.string().email('Invalid email').nonempty('Email is required'),
    // Add validation rules for other fields as needed
});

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

function HeroTwo(props){
    const hsFormId = "AWSLeadMagnet"
        // https://tailgrids.com/components/modals
    const [modalOpen, setModalOpen] = useState(false);

    const trigger = useRef(null);
    const modal = useRef(null);

    const {executeRecaptcha} = useGoogleReCaptcha();
    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
            console.log('Execute recaptcha not yet available');
            return;
        }

        const token = await executeRecaptcha('UserStartLeadMagnet');
        return token
    }, [executeRecaptcha]);

    // close on click outside
    useEffect(() => {
        const clickHandler = ({ target }) => {
            // todo: fix this. It will close if you click anywhere other than the video player or book a meeting link
            if (!modal.current) return;
            // if (
            //     !modalOpen ||
            //     modal.current.contains(target) ||
            //     trigger.current.contains(target)
            // )
            //     return;
            setModalOpen(false);
        };
        document.addEventListener("click", clickHandler);
        return () => document.removeEventListener("click", clickHandler);
    });

    // close if the esc key is pressed
    useEffect(() => {
        const keyHandler = ({ keyCode }) => {
            if (!modalOpen || keyCode !== 27) return;
            setModalOpen(false);
        };
        document.addEventListener("keydown", keyHandler);
        return () => document.removeEventListener("keydown", keyHandler);
    });

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            // Send GTM Event
            sendGTMEvent({ event: 'generate_lead' })
            setModalOpen(true)
            props.setPhase("questionnaire");
            handleReCaptchaVerify()
                .then(recaptchaToken => {
                    send_to_rh(values["email"], recaptchaToken)
                })

            // Reset form if needed
            // resetForm();

            // Handle any other logic after successful submission
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };

        function send_to_rh() {
        fetch("https://tlmqd7ic4e.execute-api.us-east-1.amazonaws.com/finish", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                submission_id: props.user.submission_id,
                submission_time: props.user.submission_time,
                email: props.user.email,
                results: props.questions
            })
        })
            .then(response => response.json())
            .then(data => {
                //    todo: set response id in user object
            })
            .catch(error => {
                console.error(error);
            });
    }

    if (!props.resultsSent) {
        props.setResultsSent(true)
        send_to_rh()
    }

    return (
        <div className=" flex flex-col items-center px-16px gap-64px">
            <div className=" flex flex-row items-center flex-wrap w-full ">
                <div className=" flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto">
                    <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                        AWS security issues identified in 5 minutes
                    </h1>
                    <h2 className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
                    AWS is complicated. Understanding whether you're vulnerable to attack shouldn't be.
                    </h2>
                </div>
                <div className="w-full px-4 lg:w-1/2 lg:p-6px">
                    <div
                        className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                        <h2 className="mb-8 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                            Get your free report
                        </h2>
                        {/*<p className="mb-8 text-base font-medium text-white">*/}
                        {/*    🗓️ April 3, at 2 PM Eastern Time*/}
                        {/*</p>*/}
                        <Formik
                            initialValues={{firstName: "", lastName: "", email: ""}}
                            validate={(values) => {
                                try {
                                    eventRegistrationValidationSchema.parse(values);
                                } catch (error) {
                                    return error.formErrors.fieldErrors;
                                }
                            }}
                            onSubmit={onSubmit}
                        >
                            {({isSubmitting}) => (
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
                                        <div className="w-full px-2 flex flex-col gap-16px">
                                            <button
                                                type="submit"
                                                className="flex gap-4px w-full items-center justify-center rounded-md bg-white px-3 py-3 text-sm font-medium text-rh-blue-900 hover:bg-rh-blue-100"
                                            >
                                                {/*<PlayCircleOutline/>*/}
                                                Get Started
                                            </button>
                                            <div className="text-sm text-white text-center">
                                                By getting started, you agree to Relay Hawk's <a className="underline"
                                                                                             href="/legal/terms-of-service">Terms of Service</a> and <a className="underline"
                                                                                             href="/legal/privacy-policy">Privacy
                                                Policy</a>.
                                            </div>
                                        </div>
                                    </div>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Hero(props) {
        const hsFormId = "AWSLeadMagnet"
        // https://tailgrids.com/components/modals
    const [modalOpen, setModalOpen] = useState(false);

    const trigger = useRef(null);
    const modal = useRef(null);

    const {executeRecaptcha} = useGoogleReCaptcha();
    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
            console.log('Execute recaptcha not yet available');
            return;
        }

        const token = await executeRecaptcha('UserStartLeadMagnet');
        return token
    }, [executeRecaptcha]);

    // close on click outside
    useEffect(() => {
        const clickHandler = ({ target }) => {
            // todo: fix this. It will close if you click anywhere other than the video player or book a meeting link
            if (!modal.current) return;
            // if (
            //     !modalOpen ||
            //     modal.current.contains(target) ||
            //     trigger.current.contains(target)
            // )
            //     return;
            setModalOpen(false);
        };
        document.addEventListener("click", clickHandler);
        return () => document.removeEventListener("click", clickHandler);
    });

    // close if the esc key is pressed
    useEffect(() => {
        const keyHandler = ({ keyCode }) => {
            if (!modalOpen || keyCode !== 27) return;
            setModalOpen(false);
        };
        document.addEventListener("keydown", keyHandler);
        return () => document.removeEventListener("keydown", keyHandler);
    });

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            // Send GTM Event
            sendGTMEvent({ event: 'generate_lead' })
            setModalOpen(true)
            props.setPhase("questionnaire");
            handleReCaptchaVerify()
                .then(recaptchaToken => {
                    send_to_rh(values["email"], recaptchaToken)
                })

            // Reset form if needed
            // resetForm();

            // Handle any other logic after successful submission
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };

        function send_to_rh() {
        fetch("https://tlmqd7ic4e.execute-api.us-east-1.amazonaws.com/finish", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                submission_id: props.user.submission_id,
                submission_time: props.user.submission_time,
                email: props.user.email,
                results: props.questions
            })
        })
            .then(response => response.json())
            .then(data => {
                //    todo: set response id in user object
            })
            .catch(error => {
                console.error(error);
            });
    }

    if (!props.resultsSent) {
        props.setResultsSent(true)
        send_to_rh()
    }

    return (
        <Container className="pb-16 pt-20 lg:pt-32">
            <div className=" flex flex-col items-center px-16px gap-64px">
                <div className=" flex flex-row items-center flex-wrap w-full ">
                    <div className=" flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto">
                        <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                            AWS security issues identified in 5 minutes
                        </h1>
                        <h2 className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
                            AWS is complicated. Understanding whether you're vulnerable to attack shouldn't be.
                        </h2>
                    </div>
                    <div className="w-full px-4 lg:w-1/2 lg:p-6px">
                        <div
                            className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                            <h2 className="mb-8 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                                Get your free report
                            </h2>
                            {/*<p className="mb-8 text-base font-medium text-white">*/}
                            {/*    🗓️ April 3, at 2 PM Eastern Time*/}
                            {/*</p>*/}
                            <Formik
                                initialValues={{firstName: "", lastName: "", email: ""}}
                                validate={(values) => {
                                    try {
                                        eventRegistrationValidationSchema.parse(values);
                                    } catch (error) {
                                        return error.formErrors.fieldErrors;
                                    }
                                }}
                                onSubmit={onSubmit}
                            >
                                {({isSubmitting}) => (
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
                                            <div className="w-full px-2 flex flex-col gap-16px">
                                                <button
                                                    type="submit"
                                                    className="flex gap-4px w-full items-center justify-center rounded-md bg-white px-3 py-3 text-sm font-medium text-rh-blue-900 hover:bg-rh-blue-100"
                                                >
                                                    {/*<PlayCircleOutline/>*/}
                                                    Get Started
                                                </button>
                                                <div className="text-sm text-white text-center">
                                                    By getting started, you agree to Relay Hawk's <a
                                                    className="underline"
                                                    href="/legal/terms-of-service">Terms of Service</a> and <a
                                                    className="underline"
                                                    href="/legal/privacy-policy">Privacy
                                                    Policy</a>.
                                                </div>
                                            </div>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        </div>
                    </div>
                </div>
            </div>
        </Container>
    )
}