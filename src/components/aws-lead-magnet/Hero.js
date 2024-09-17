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
    firstName: z.string().nonempty('First name is required'),
    lastName: z.string().nonempty('Last name is required'),
    email: z
    .string()
    .min(1, 'Email is required') // Check for empty email first
    .refine((value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), {
      message: "Invalid email address",
    }), // Then check for a valid email format
    // Add validation rules for other fields as needed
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

function CTA(props){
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
        const clickHandler = ({target}) => {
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
        const keyHandler = ({keyCode}) => {
            if (!modalOpen || keyCode !== 27) return;
            setModalOpen(false);
        };
        document.addEventListener("keydown", keyHandler);
        return () => document.removeEventListener("keydown", keyHandler);
    });

    const onSubmit = async (values, {setSubmitting}) => {
        try {
            // Store firstName, lastName, and email in props for use in other components
            props.setUser(prevUser => ({
                ...prevUser,
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
            }));

            // Send GTM Event
            sendGTMEvent({event: 'generate_lead'})
            setModalOpen(true)
            props.setPhase("questionnaire");
            handleReCaptchaVerify()
                .then(recaptchaToken => {
                    send_to_rh(values.email, recaptchaToken)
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

    function send_to_rh(email, recaptchaToken) {
        fetch("https://tlmqd7ic4e.execute-api.us-east-1.amazonaws.com/start", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                recaptcha_token: recaptchaToken,
            })
        })
            .then(response => response.json())
            .then(data => {
                props.setUser(prevUser => ({
                    ...prevUser,
                    email: email,
                    submission_id: data["submission_id"],
                    submission_time: data["submission_time"],
                }));
            })
            .catch(error => {
                console.error(error);
            });
    }

    return (
        <div className="w-full px-4 lg:w-1/2 lg:p-6px">
            <div
                className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                <h2 className="mb-8 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                    Get your free assessment
                </h2>
                <Formik
                    initialValues={{firstName: "", lastName: "", email: ""}}
                    validate={(values) => {
                        try {
                          eventRegistrationValidationSchema.parse(values);
                          return undefined; // No errors
                        } catch (error) {
                          // Ensure the errors are returned in a way Formik understands
                          return error.formErrors ? error.formErrors.fieldErrors : {};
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
    )
}

export default function Hero(props) {

    return (
        <Container className="pb-16 pt-32px lg:pt-64px lg:min-h-[800px]">
            <div className=" flex flex-col items-center px-16px gap-64px">
                <div className=" flex flex-row items-center flex-wrap w-full gap-64px lg:gap-0">
                    <div className=" flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto ">
                        <h1 className="text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                            AWS accounts are compromised every day. Is yours next?
                        </h1>
                        <h2 className="mx-auto pt-32px max-w-2xl text-lg tracking-tight text-slate-700">
                            Not everyone employs an AWS security expert. You don't need one to conduct this free assessment. In under five minutes, you will learn whether your AWS account has one of the commonly exploited security misconfigurations.
                        </h2>
                    </div>
                    <CTA {...props} />
                </div>
            </div>
        </Container>
    )
}