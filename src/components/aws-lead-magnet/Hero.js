import React, {useCallback} from "react";
import Box from "@mui/material/Box";
import Button from "@/components/button";
import {useForm} from "react-hook-form";
import {useGoogleReCaptcha} from "react-google-recaptcha-v3";
import {Container} from "@/components/aws-lead-magnet/Container";

export default function Hero( props ){
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const { executeRecaptcha } = useGoogleReCaptcha();
    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
            console.log('Execute recaptcha not yet available');
            return;
        }

        const token = await executeRecaptcha('UserStartLeadMagnet');
        return token
    }, [executeRecaptcha]);

    function onSubmit(data){
        // changing phase before submitting recaptcha so the HTTP requests are made async.
        props.setPhase("questionnaire");
        handleReCaptchaVerify()
            .then(recaptchaToken=> {
                send_to_rh(data["email"], recaptchaToken)
            })
    }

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
        <Container>
        <div className=" h-[700px] flex flex-col">
            <div
                className=" flex flex-col justify-start items-start gap-16px w-full md:w-[70%] p-6 box-border grow items-center justify-center ">
                <p className="  border-[#2b333bff] text-4xl leading-[122%]  font-objektiv mk1  font-[800] text-rh-neutral-900">
                    AWS security issues identified in under 5 minutes
                </p>
                <p className="  border-[#2b333bff] text-2xl leading-[122%]  font-objektiv mk1 text-rh-neutral-900">
                    AWS is complicated. Understanding whether you're vulnerable to attack shouldn't be.
                </p>
            </div>
            <div
                className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-rh-neutral-900">
                {/*<div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-[rgba(35,31,32,1)]">*/}
                <div className=" flex flex-col justify-start items-start gap-16px w-[100%] h-[100%] p-6 box-border">
                    <p className="font-objektiv text-white">
                        Relay Hawk analyzes AWS infrastructure and detects issues in minutes. To get started, enter the
                        email address where you would like the security report sent.
                    </p>
                    <Box
                        className=" flex flex-col justify-start items-start gap-2 mt-8px md:gap-16px w-[100%] box-border"
                        component="form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="relative w-[100%]">
                            <label htmlFor="email"
                                   className="absolute -top-2 md:-top-3 left-2 inline-block bg-rh-neutral-900 px-1 text-xs md:text-base font-medium text-white">E-mail</label>
                            <input type="email" inputMode="email" name="email" id="email"
                                   className="block w-full rounded-md border-0 py-1.5 md:py-16px text-rh-neutral-100 shadow-sm ring-1 ring-inset ring-rh-neutral-300 placeholder:text-rh-neutral-400 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 sm:text-xl sm:leading-6 bg-rh-neutral-900"
                                   placeholder="user@contoso.com"
                                   {...register("email", {
                                       required: true,
                                       pattern: {
                                           value: /\S+@\S+\.\S+/,
                                           message: "This does not look like a valid email address."
                                       }
                                   })}
                            />
                            {errors.email &&
                                <div className=" text-rh-red-200">
                                    {errors.email.message}
                                </div>
                            }
                        </div>
                        <Button
                            type="submit"
                            data-dd-action-name="lead-magnet-start"
                        >
                            Get Started
                        </Button>
                    </Box>
                </div>
            </div>
        </div>
            </Container>
    )
}