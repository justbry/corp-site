import {Fragment} from "react";
import Box from "@mui/material/Box";
import {Button, Typography} from "@mui/material";
import Link from "next/link";
import * as React from "react";
import {useForm} from "react-hook-form";
import CheckIcon from "@mui/icons-material/Check";
import Image from "next/image";
import EmailFormSubmission from "@/components/email-form-submission";

const postSubmission = (<Fragment>Thank you your signing up for the webinar. You will receive a confirmation email with the webinar information. Would you like to sign up for all future cybersecurity webinars for answering services hosted by Relay Hawk?</Fragment>)

function RansomwareWorkshopTwo() {
    return (
        <div className="flex flex-col w-full bg-rh-blue-900 items-center">
            <div className=" flex flex-col py-128px px-16px gap-64px max-w-[800px]">
                <div>
                <h2 className="mb-4 text-3xl font-semibold leading-snug text-white md:text-[40px]">
                    <span className="pr-0.5">Ransomware webinar</span>
                </h2>
                <p className="mb-8 text-base leading-relaxed text-white md:pr-10">
                    How will your company respond to a ransomware attack? On April 3 at 2 PM ET, you can walk through a realistic ransomware scenario designed to mimic the setup of an Amtelco IT environment. Afterward, you will know how your business can better detect and respond to a ransomware attack.
                </p>
                {/*<a*/}
                {/*    href="https://meetings.hubspot.com/justin-massey"*/}
                {/*    className="inline-block rounded-md border border-transparent bg-white px-7 py-3 text-base font-medium text-rh-blue-900 transition hover:bg-rh-blue-100"*/}
                {/*>*/}
                {/*    Schedule a call*/}
                {/*</a>*/}
                    <EmailFormSubmission theme="dark" align="left" submittedText={postSubmission} formName="WebinarRansomwareNAEO">
                        Register
                    </EmailFormSubmission>
                </div>
            </div>

        </div>
    )
}

function RansomwareWorkshop() {
    return (
        <section className="bg-white py-20 dark:bg-dark lg:py-[120px]">
            <div className="container w-full">
                <div className="relative overflow-hidden">
                    <div className="flex flex-wrap items-stretch">
                        <div className="w-full lg:w-6/12">
                            <div className="relative bg-rh-blue-900 px-6 py-[65px] dark:bg-dark-2 sm:px-10 md:px-14 lg:pl-[70px] lg:pr-0">
                                <h2 className="mb-4 text-3xl font-semibold leading-snug text-white md:text-[40px]">
                                    <span className="pr-0.5">Ransomware Workshop</span>
                                </h2>
                                <p className="mb-8 text-base leading-relaxed text-white md:pr-10">
                                    How will your company respond to a ransomware attack? OEO attendees who schedule a meeting before March 22nd will receive a free ransomware workshop if you sign up for our TAS Security Starter Package.
                                </p>
                                <a
                                    href="javascript:void(0)"
                                    className="inline-block rounded-md border border-transparent bg-rh-blue-500 px-7 py-3 text-base font-medium text-white transition hover:bg-opacity-90"
                                >
                                    Explore
                                </a>

                                <div>
                  <span className="absolute bottom-0 left-0">
                    <svg
                        width="33"
                        height="33"
                        viewBox="0 0 33 33"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                          cx="6.288"
                          cy="25.9913"
                          r="1.39737"
                          transform="rotate(-90 6.288 25.9913)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 18.5849 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 30.7216 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="13.6944"
                          r="1.39737"
                          transform="rotate(-90 6.288 13.6944)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 18.5849 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 30.7216 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="1.3973"
                          r="1.39737"
                          transform="rotate(-90 6.288 1.3973)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 18.5849 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 30.7216 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                    </svg>
                  </span>
                                    <span className="absolute right-0 top-0 z-10 lg:right-[-100px]">
                    <svg
                        width="33"
                        height="33"
                        viewBox="0 0 33 33"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                          cx="6.288"
                          cy="25.9913"
                          r="1.39737"
                          transform="rotate(-90 6.288 25.9913)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 18.5849 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 30.7216 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="13.6944"
                          r="1.39737"
                          transform="rotate(-90 6.288 13.6944)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 18.5849 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 30.7216 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="1.3973"
                          r="1.39737"
                          transform="rotate(-90 6.288 1.3973)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 18.5849 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 30.7216 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                    </svg>
                  </span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-6/12">
                            <div className="relative hidden h-full w-full overflow-hidden lg:block">
                                <div className="absolute -left-20 top-[-10%] h-[200%] w-[120px] rotate-12 bg-dark dark:bg-dark-2"></div>

                                <img
                                    src="https://cdn.tailgrids.com/2.0/image/marketing/images/cta/image-02.jpg"
                                    alt="image"
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    function onSubmit() {
        setSubmitted(true)
    }
    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.
            </div>
        )
    } else {
        return (
            <Box className=" flex flex-row justify-center items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
                <div className="relative w-[300px]">
                    <label htmlFor="email"
                           className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
                        E-mail
                    </label>
                    <input type="text" name="email" id="email"
                           className="block w-full rounded-md border-0 py-12px text-rh-neutral-900 h-48px
                           sm:text-sm
                           sm:leading-6 bg-white
                           shadow-sm
                           ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400
                           placeholder:text-rh-neutral-400"
                           placeholder="your.name@answeringservice.com"
                           {...register("email", {
                                   required: true,
                                   pattern: {
                                       value: /\S+@\S+\.\S+/,
                                       message: "This does not look like a valid email address."
                                   }
                               }
                           )}
                    />
                    {errors.email &&
                        <div className=" text-rh-red-200">
                            {errors.email.message}
                        </div>
                    }
                </div>
                <button type="submit"
                        className="rounded-md bg-rh-blue-500 px-16px py-12px
                        text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600
                        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-rh-blue-500
                        h-48px
                        ">
                    Let's Talk
                </button>
            </Box>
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
                    <Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D', textAlign: 'center' }}>Answering services that trust Relay Hawk</Typography>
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
                {/*<LetsTalk />*/}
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
    // const postSubmission = (<Fragment>
    //     Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.*/}
    // </Fragment>);
    return (
        <div className="flex flex-col w-full">
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
                {/* todo: make hero take up more space and have breakpoints */}
                <div className=" flex flex-col items-center py-128px px-16px gap-64px max-w-[800px]">
                    <div className=" flex flex-col gap-24px">
                        {/*<Typography variant="h1" textAlign="center">Welcome to {eventName} {year}!</Typography>*/}
                        <Typography variant="h1" textAlign="center">How will you respond to a ransomware attack?</Typography>
                        <Typography variant="h2" textAlign="center">Register for a webinar on April 3 at 2 PM ET to learn how you can better detect and respond to a ransomware attack.</Typography>
                    </div>
                    <div className=" flex flex-col gap-12px items-center">
                        {/*<EmailFormSubmission>*/}
                        <EmailFormSubmission submittedText={postSubmission} formName="WebinarRansomwareNAEO">
                            Register
                        </EmailFormSubmission>
                    </div>
                </div>
            </Box>
            <RansomwareWorkshopTwo />
            {/*  value props */}
            {/*<RansomwareWorkshop />*/}
            {/*<Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'url(/images/operator-1.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover' }}>*/}
            {/*    <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',*/}
            {/*        maxWidth: '800px', gap: '48px', color: '#ffffff', paddingRight: '24px',  paddingLeft: '24px' }}>*/}
            {/*        /!*<Typography sx={{ fontSize: 20, fontWeight: 400, color: '#F2F5F7' }}>Exclusive offer for OEO attendees.</Typography>*!/*/}
            {/*        <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '24px', color: '#ffffff' }}>*/}
            {/*            <Typography sx={{ fontSize: 30, fontWeight: 400 }}>Exclusive offer for OEO attendees</Typography>*/}
            {/*            <ValueProp name="Ransomware Protection" description="Prioritize changes to reduce the likelihood of a ransomware attack" />*/}
            {/*            <ValueProp name="Remote Operators" description="Address remote configuration issues before the attackers exploit them." />*/}
            {/*            <ValueProp name="Compliance" description="Meet security requirements like PCI and HIPAA with our continuous monitoring, vulnerability scanning, and penetration testing." />*/}
            {/*            <ValueProp name="Self Hosted TAS Systems" description="Identify security issues with your telecom software." />*/}
            {/*        </Box>*/}
            {/*        <Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>*/}
            {/*    </Box>*/}
            {/*</Box>*/}
            <SectionSocialProof />
            {/*  why section */}
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  background: 'url(/images/operator-2.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover'  }}>
                <Box sx={{ display: 'flex', flexDirection: 'row',}}>
                    <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',  paddingRight: '24px',  paddingLeft: '24px',
                        maxWidth: '800px', gap: '48px', color: '#ffffff' }}>
                        <Typography variant="h2" sx={{ fontWeight: '400' }}>Don't have a Chief Security Officer? We act as one.</Typography>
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
                        {/*<Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>*/}
                        {/*<EmailFormSubmission theme="dark" align="left">*/}
                        {/*    Register*/}
                        {/*</EmailFormSubmission>*/}
                    </Box>
                </Box>
            </Box>
            <SectionProtect />
        </div>
    )
}