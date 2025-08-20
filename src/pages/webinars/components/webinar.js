import {Fragment, useState, useRef, useEffect} from "react";
import Box from "@mui/material/Box";
import {Button, Typography} from "@mui/material";
import Link from "next/link";
import * as React from "react";
import {useForm} from "react-hook-form";
import CheckIcon from "@mui/icons-material/Check";
import Image from "next/image";
import EmailFormSubmission from "@/components/email-form-submission";
import { Formik, Field, Form, ErrorMessage } from "formik";
import { z } from 'zod';
import {sendGTMEvent} from '@next/third-parties/google'
import {useRouter} from "next/router";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
// import ReactPlayer from "react-player/vimeo";
import dynamic from 'next/dynamic';
import {PlayCircleFilled, PlayCircleOutline, PlayArrow, PlayArrowOutlined} from "@mui/icons-material";

const ReactPlayer = dynamic(() => import('react-player/vimeo'), { ssr: false });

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


function SectionSocialProof(){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  backgroundColor: '#ffffff'  }}>
            <div className="flex flex-col max-w-[800px] py-64px">
                <div className=" flex flex-col gap-48px max-w-800">
                    <h2 className="text-3xl font-bold text-rh-blue-900 sm:text-4xl xl:text-3xl text-center">Companies that trust Relay Hawk</h2>
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '64px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://callcenterusa.com/">
                                <Image src="/images/customers/callcenterusa.png" alt="Call Center USA" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://alwaysanswer.com/">
                                <Image src="/images/customers/alwaysanswer.webp" alt="Always Answer" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.directlineinc.com/">
                                <Image src="/images/customers/direct_line.png" alt="Direct Line Tele Response" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.ambscallcenter.com/">
                                <Image src="/images/customers/ambs.svg" alt="Ambs Call Center" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.advantagetelemessaging.com">
                                <Image src="/images/customers/atm.png" alt="Advantage TeleMessaging" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://asuperiorcontactcenter.com/">
                                <Image src="/images/customers/ascc.webp" alt="ASuperior Contact Center" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                    </Box>
                </div>
                {/*<LetsTalk />*/}
            </div>
        </Box>
    )
}


const eventRegistrationValidationSchema = z.object({
    firstName: z.string().nonempty('First Name is required'),
    lastName: z.string().nonempty('Last Name is required'),
    email: z.string().email('Invalid email').nonempty('Email is required'),
    // Add validation rules for other fields as needed
});

function Event({webinarName, hsFormId, vimeoUrl, isFutureEvent, eventDate, children}) {
    const [modalOpen, setModalOpen] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false); // State to track form submission
    const trigger = useRef(null);
    const modal = useRef(null);

    // close on click outside
    useEffect(() => {
        const clickHandler = ({ target }) => {
            if (!modal.current || !trigger.current) return; // Check if modal and trigger are defined
            if (!modalOpen || modal.current.contains(target) || trigger.current.contains(target)) return;
            setModalOpen(false);
        };
        document.addEventListener("click", clickHandler);
        return () => document.removeEventListener("click", clickHandler);
    }, [modalOpen]);

    // close if the esc key is pressed
    useEffect(() => {
        const keyHandler = ({ keyCode }) => {
            if (!modalOpen || keyCode !== 27) return;
            setModalOpen(false);
        };
        document.addEventListener("keydown", keyHandler);
        return () => document.removeEventListener("keydown", keyHandler);
    }, [modalOpen]);

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            sendGTMEvent({ event: 'generate_lead' });
            if (isFutureEvent) {
                setFormSubmitted(true); // Set form submitted state to true
            } else {
                handleWatchNow();
            }
            // Handle future event logic here (e.g., send registration confirmation email)
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };

    const handleWatchNow = () => {
        setModalOpen(true); // Open the modal when "Watch now" is clicked
    };

    return (
        <div className="flex flex-col w-full">
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
                <div className=" flex flex-col items-center pt-32px pb-64px lg:py-128px px-16px gap-64px">
                    <div className=" flex flex-row items-center flex-wrap w-full ">
                        <div className=" flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto">
                            {children}
                        </div>
                        <div className="w-full px-4 lg:w-1/2 lg:p-6px">
                            <div className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                                {formSubmitted ? ( // Conditional rendering based on form submission
                                    <div className="text-justify">
                                        <h2 className="mb-4 text-2xl font-bold text-white">Thank you for registering!</h2>
                                        <p className="mb-4 text-white">You will receive an email with a calendar invite. If you would like to have a 1-on-1 conversation about adopting AI or improving your cybersecurity with Relay Hawk's founder, click the button below.</p>
                                        <a 
                                            href="https://savvycal.com/justinmassey/chat-with-justin" // Link to book a meeting
                                            className="inline-block rounded-md bg-white px-4 py-2 text-rh-blue-900 hover:bg-rh-blue-100"
                                        >
                                            Book a meeting with the founder
                                        </a>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="mb-2 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                                            {isFutureEvent ? "Register for the webinar" : "Watch the webinar now"}
                                        </h2>
                                        {isFutureEvent && eventDate && (
                                            <p className="mb-8 text-base font-medium text-white">
                                                {eventDate}
                                            </p>
                                        )}
                                        <Formik
                                            initialValues={{ firstName: "", lastName: "", email: "" }}
                                            validate={(values) => {
                                                try {
                                                    eventRegistrationValidationSchema.parse(values);
                                                } catch (error) {
                                                    return error.formErrors.fieldErrors;
                                                }
                                            }}
                                            onSubmit={onSubmit}
                                        >
                                            {({ isSubmitting }) => (
                                                <Form className={hsFormId} >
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
                                                                
                                                                {isFutureEvent ? <>Register now</> : <><PlayCircleOutline />Watch now</>}
                                                            </button>
                                                            <div className="text-sm text-white text-center">
                                                                By registering, you agree to Relay Hawk's <a className="underline" href="/legal/privacy-policy">Privacy Policy</a>.
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Form>
                                            )}
                                        </Formik>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </Box>
            <SectionSocialProof />
            {!isFutureEvent && (
                <div
                    className={`fixed left-0 z-50 top-0 flex h-full min-h-screen w-full items-center justify-center bg-rh-blue-900/90 px-4 py-5 ${
                        modalOpen ? "block" : "hidden"
                    }`}
                >
                    <div
                        ref={modal}
                        onFocus={() => setModalOpen(true)}
                        onBlur={() => setModalOpen(false)}
                        // className="flex flex-col gap-32px w-full max-w-[1200px] rounded-[20px] bg-white px-8 py-12 text-center dark:bg-dark-2 md:px-[70px] md:py-[60px] items-center"
                        className="flex flex-col gap-8 w-full max-w-[1200px] rounded-[20px] bg-white px-4 py-12 text-center dark:bg-dark-2 md:px-[70px] md:py-[60px] items-center overflow-hidden"
                    >
                        <h3 className="text-xl font-semibold text-rh-blue-900 sm:text-2xl">
                            {webinarName}
                        </h3>
                        <div className="md:h-[400px] w-full">
                        <ReactPlayer
                            url={vimeoUrl}
                            controls
                            width="100%"
                            height="100%"
                        />
                        </div>
                        <div className="-mx-3 flex flex-wrap">
                            <div className="x-3">
                                <button className="block w-full rounded-md border border-primary bg-rh-blue-500 p-3 text-center text-base font-medium text-white transition hover:bg-blue-dark">
                                    <a href='https://savvycal.com/justinmassey/chat-with-justin'>Book a meeting with the founder of Relay Hawk</a>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default function Webinar({description, pageTitle, url, imageURL, webinarName, hsFormId, vimeoUrl, children, ...rest}) {
    return (
        <>
            <Head
                description={description}
                title={pageTitle}
                url={url}
                imageURL={imageURL}
            />
            <div className="flex flex-col">
                <NavBar></NavBar>
                {/*  Contact section */}
                <Event webinarName={webinarName} hsFormId={hsFormId} vimeoUrl={vimeoUrl} {...rest}>
                    {children}
                </Event>
                <Footer />
            </div>
        </>

    )
}
