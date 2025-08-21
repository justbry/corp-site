import {Fragment} from "react";
import Box from "@mui/material/Box";
import {Button, Typography} from "@mui/material";
import Link from "next/link";
import * as React from "react";
import CheckIcon from "@mui/icons-material/Check";
import Image from "next/image";
import { Formik, Field, Form, ErrorMessage } from "formik";
import {sendGTMEvent} from '@next/third-parties/google';
import { getFormspreeEndpoint } from '@/constants/formspreeConfig';

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            // Send GTM Event
            sendGTMEvent({ event: 'generate_lead' });

            // Get Formspree endpoint
            const formspreeEndpoint = getFormspreeEndpoint();

            if (!formspreeEndpoint) {
                console.error('No Formspree endpoint found for form: GeneralEventContact');
                return;
            }

            // Submit form to Formspree
            const response = await fetch(formspreeEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...values,
                    formId: 'GeneralEventContact',
                    timestamp: new Date().toISOString(),
                    source: window.location.href
                })
            });

            if (!response.ok) {
                throw new Error(`Formspree submission failed: ${response.status}`);
            }

            setSubmitted(true);
        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };

    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you for reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://savvycal.com/justinmassey/chat-with-justin">here</a>.
            </div>
        )
    } else {
        return (
            <Formik
                initialValues={{ email: "" }}
                validate={(values) => {
                    const errors = {};
                    if (!values.email) {
                        errors.email = 'Email is required';
                    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
                        errors.email = 'Invalid email address';
                    }
                    return errors;
                }}
                onSubmit={onSubmit}
            >
                {({ isSubmitting }) => (
                    <Form className="GeneralEventContact">
                        <Box className=" flex flex-row justify-center items-start gap-2 w-[100%] box-border">
                            <div className="relative w-[300px]">
                                <label htmlFor="email"
                                       className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-blue-900">
                                    E-mail
                                </label>
                                <Field
                                    type="text"
                                    name="email"
                                    id="email"
                                    className="block w-full rounded-md border-0 py-12px text-rh-blue-900 h-48px
                                    sm:text-sm
                                    sm:leading-6 bg-white
                                    shadow-sm
                                    ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400
                                    placeholder:text-rh-neutral-400"
                                    placeholder="your.name@answeringservice.com"
                                />
                                <ErrorMessage name="email" component="div" className=" text-rh-red-200" />
                            </div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-md bg-rh-blue-500 px-16px py-12px
                                text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600
                                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-rh-blue-500
                                h-48px
                                disabled:opacity-50"
                            >
                                {isSubmitting ? 'Sending...' : 'Let\'s Talk'}
                            </button>
                        </Box>
                    </Form>
                )}
            </Formik>
        )
    }
}

function ValueProp(props){
    return (
        <Box>
            <Typography sx={{ fontSize: 24, fontWeight: 400 }}>{props.name}</Typography>
            <Typography sx={{ fontSize: 18, fontWeight: 400, color: '#F2F5F7' }}>{props.description}</Typography>
        </Box>
    )
}

function CheckItem({children}){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', color: '#2B333B'  }}>
            <CheckIcon color={"primary"}></CheckIcon>
            <Typography sx={{ fontSize: 18, fontWeight: 400, color: '#161A1D'  }}>{children}</Typography>
        </Box>
    )
}

function SectionSocialProof(){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  backgroundColor: '#ffffff'  }}>
            <Box sx={{  display: 'flex', flexDirection: 'column', paddingTop: '72px', paddingBottom: '72px',  paddingRight: '24px',  paddingLeft: '24px',
                maxWidth: '800px', gap: '72px'}}>
                <div className=" flex flex-col gap-48px">
                    <Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D', textAlign: 'center' }}>Answering services that trust us</Typography>
                    {/*<Typography>Here are just a few answering services that trust Relay Hawk:</Typography>*/}
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '64px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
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
                <LetsTalk />
            </Box>
        </Box>
    )
}

function SectionProtect(){
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col flex-start py-48px px-24px max-w-[800px] gap-24px">
                <h3 className="text-3xl text-rh-neutral-800">Protect your answering service</h3>
                <p className="text-xl text-rh-neurtal-800">Relay Hawk provides a wide variety of security solutions to protect your answering service including risk assessments, vulnerability scanning, and penetration testing. Relay Hawk combines all of this into a single tool that will:</p>
                <div className="flex flex-col gap-32px">
                    <CheckItem>Identify and prioritize security issues</CheckItem>
                    <CheckItem>Automate the security checks</CheckItem>
                    <CheckItem>Monitor your systems for security issues on an ongoing basis</CheckItem>
                </div>
            </div>
        </div>
    )
}

export default function Event({eventName, year}) {
    return (
        <div className="flex flex-col w-full">
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
                {/* todo: make hero take up more space and have breakpoints */}
                <div className=" flex flex-col items-center py-64px px-16px gap-64px max-w-[800px]">
                    <div className=" flex flex-col gap-24px">
                        <Typography variant="h1" textAlign="center">Welcome to {eventName} {year}!</Typography>
                        <Typography variant="h2" textAlign="center">Relay Hawk can help secure your answering service</Typography>
                    </div>
                    <Link href="/discover-your-top-cybersecurity-priority">
                        <button
                            // className=" bg-rh-green-600 shadow-[inset_0_1px_0_rgba(61,245,113,0.6),0_1px_3px_hsla(0,0%,0%,0.2)]"
                            className="rounded-md bg-rh-green-600
                            px-32px py-16px
                            text-xl text-white
                            shadow-inner
                            {/*shadow-[inset 0 1px 0 rgba(255, 0, 0, 1)]*/}
                            shadow-[inset_0_1px_0_rgba(61,245,113,0.6),0_2px_3px_hsla(0,0%,0%,0.6)]
                            hover:bg-rh-green-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                        >
                            Spend five minutes and discover the top<br />cybersecurity priority to protect your business
                        </button>
                    </Link>
                </div>
            </Box>
            {/*  value props */}
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'url(/images/operator-1.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover' }}>
                <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',
                    maxWidth: '800px', gap: '48px', color: '#ffffff', paddingRight: '24px',  paddingLeft: '24px' }}>
                    <Typography sx={{ fontSize: 20, fontWeight: 400, color: '#F2F5F7' }}>In the answering service industry, we know every call counts. Relay Hawk helps you identify ways to improve the security of your business without sacrificing uptime.</Typography>
                    <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '24px', color: '#ffffff' }}>
                        <Typography sx={{ fontSize: 30, fontWeight: 400 }}>We're here to help you with:</Typography>
                        <ValueProp name="Ransomware Protection" description="Prioritize changes to reduce the likelihood of a ransomware attack" />
                        <ValueProp name="Remote Operators" description="Address remote configuration issues before the attackers exploit them." />
                        <ValueProp name="Compliance" description="Meet security requirements like PCI and HIPAA with our continuous monitoring, vulnerability scanning, and penetration testing." />
                        <ValueProp name="Self Hosted TAS Systems" description="Identify security issues with your telecom software." />
                    </Box>
                    <Button href="https://savvycal.com/justinmassey/chat-with-justin" variant="contained" color="white" size="large">Schedule a call</Button>
                </Box>
            </Box>
            <SectionSocialProof />
            {/*  why section */}
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  background: 'url(/images/operator-2.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover'  }}>
                <Box sx={{ display: 'flex', flexDirection: 'row',}}>
                    <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',  paddingRight: '24px',  paddingLeft: '24px',
                        maxWidth: '800px', gap: '48px', color: '#ffffff' }}>
                        <Typography variant="h2" sx={{ fontWeight: '400' }}>Why Relay Hawk?</Typography>
                        <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px', color: '#ffffff' }}>
                            <ValueProp
                                name="We know the answering service industry."
                                description="Our founder has been working with call centers since 2007 and has presented at industry conferences."
                            />
                            <ValueProp
                                name="We analyze your business operations."
                                description="We work with your operators, supervisors, and business leaders to identify what security changes we can make to improve your security, but not get in the way of doing business."
                            />
                            <ValueProp
                                name="We keep it simple."
                                description="We don't expect you to be an IT or security expert. We use terminology that you can relate to."
                            />
                            <ValueProp
                                name="We work with your systems."
                                description="Every answering service is unique. We adapt to a wide range of systems and can provide security recommendations on them all."
                            />

                        </Box>
                        <Button href="https://savvycal.com/justinmassey/chat-with-justin" variant="contained" color="white" size="large">Schedule a call</Button>
                    </Box>
                </Box>
            </Box>
            <SectionProtect />
        </div>
    )
}