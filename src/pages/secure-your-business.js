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
    phone: z.string()
        .regex(/^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/,
        'Invalid phone number. Expecting a format like one of the following: 2120001111, +12120001111, 212-000-1111, (212) 000-1111') // E.164 format validation
});

function ContactForm({hsFormId, cta}){
    const [submitted, setSubmitted] = React.useState(false);

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            // Send GTM Event
            sendGTMEvent({ event: 'generate_lead' })
            localStorage.setItem(hsFormId, 'true');
            // scroll to top of page
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // Optional smooth scrolling animation
            });
            setSubmitted(true)

            // todo: add a "your contact info has been submitted


            // Reset form if needed
            // resetForm();

            // Handle any other logic after successful submission
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div> {submitted ? (
            <div className="text-white">Relay Hawk has received your information and will contact you soon. If you would like to book a meeting with us, you can do so <a className="underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.</div>
        ) : (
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
                                                <div className="w-full px-2">
                                                    <div className="mb-4">
                                                        <InputBox
                                                            labelTitle="Phone number"
                                                            type="phone"
                                                            name="phone"
                                                            placeholder=""
                                                        />
                                                    </div>
                                                </div>
                                                <div className="w-full px-2 flex flex-col gap-16px">
                                                    <button
                                                        type="submit"
                                                        className="flex gap-4px w-full items-center justify-center rounded-md bg-white px-3 py-3 text-sm font-medium text-rh-blue-900 hover:bg-rh-blue-100"
                                                    >
                                                        {/*<PlayCircleOutline />*/}
                                                        {cta}
                                                    </button>
                                                    <div className="text-sm text-white text-center">
                                                        By registering, you agree to Relay Hawk's <a
                                                        className="underline" href="/legal/privacy-policy">Privacy
                                                        Policy</a>.
                                                    </div>
                                                </div>
                                            </div>
                                        </Form>
                                    )}
                                </Formik>
            )}
        </div>
    )
}

function Contact({pageName, hsFormId, cta, children}) {
    // https://tailgrids.com/components/modals


    const trigger = useRef(null);
    return (
        <div className="flex flex-col w-full">
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
                {/* todo: make hero take up more space and have breakpoints */}
                <div className=" flex flex-col items-center pt-32px pb-64px lg:py-128px px-16px gap-64px">
                    <div className=" flex flex-row items-center flex-wrap w-full ">
                        <div className=" flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto">
                            {children}
                        </div>
                        <div className="w-full px-4 lg:w-1/2 lg:p-6px">
                            <div className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                                <h2 className="mb-8 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                                    {cta}
                                </h2>
                                {/*<p className="mb-8 text-base font-medium text-white">*/}
                                {/*    🗓️ April 3, at 2 PM Eastern Time*/}
                                {/*</p>*/}
                                <ContactForm hsFormId={hsFormId} cta={cta}/>
                            </div>
                        </div>
                    </div>
                </div>
            </Box>
            <SectionSocialProof/>
        </div>
    )
}

function Gate({description, pageTitle, url, imageURL, pageName, hsFormId, children, cta}) {

    return (
        <Contact pageName={pageName} hsFormId={hsFormId} cta={cta}>
            {children}
        </Contact>
    )
}

export default function Page({}) {
    const pageName = "Contact Us | Relay Hawk"
    const pageTitle = pageName
    const description = `Contact Relay Hawk to secure your business`
    const url = "https://www.relayhawk.com/secure-your-business"
    const hsFormId = "ContactForm"
    const imageURL = ""
    const cta = "Request more information"


    useEffect(() => {
        const submissionState = localStorage.getItem(hsFormId);
        if (submissionState === 'true') {
        }
    }, []);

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

                <Gate
                    pageName={pageName}
                    description={description}
                    pageTitle={pageTitle}
                    url={url}
                    imageURL={imageURL}
                    hsFormId={hsFormId}
                    cta={cta}
                >
                    {/*<span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">*/}
                    {/*    ATSI + Relay Hawk*/}
                    {/*</span>*/}
                    <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                        Contact Relay Hawk
                    </h1>
                    {/*<span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">*/}
                    {/*    On-Demand*/}
                    {/*</span>*/}
                    <h2 className="mt-16px mb-16px text-base text-rh-blue-900">
                        Don't be the victim of the next breach. Relay Hawk's security products and services reduce the likelihood and impact of a successful cybersecurity attack on your business.
                    </h2>
                </Gate>
            )
                {/*<Event pageName={pageName} hsFormId={hsFormId} cta={cta}>*/}
                {/*    {children}*/}
                {/*</Event>*/}
                <Footer />
            </div>
        </>

    )
}