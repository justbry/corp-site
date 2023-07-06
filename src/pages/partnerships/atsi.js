import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Home.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Button, TextField, Typography} from "@mui/material";
import {createTheme} from "@mui/material";
import Footer from "@/components/footer";
import * as React from "react";
import CheckIcon from '@mui/icons-material/Check';
import RHButton from "@/components/button"
import {useForm} from "react-hook-form";
import Link from 'next/link';

function Testimonial() {
    return (
        <section className="relative isolate overflow-hidden bg-white px-6 py-24 sm:py-32 lg:px-8">
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_50rem_at_top,theme(colors.rh-blue-100),white)] opacity-20" />
            <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-white shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-50 sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center" />
            <div className="mx-auto max-w-[752px]">
                <img className="mx-auto h-20" src="/images/customers/atm-nobg.png" alt="" />
                <figure className="mt-10">
                    <blockquote className="text-center text-xl font-semibold leading-8 text-gray-900 sm:text-2xl sm:leading-9">
                        <p>
                            “Relay Hawk has improved how we approach security in our answering service. Their security recommendations have significantly enhanced our security posture, instilling confidence in our ability to protect our client's data.”
                        </p>
                    </blockquote>
                    <figcaption className="mt-10">
                        <img
                            className="mx-auto h-10 w-10 rounded-full"
                            src="/images/customers/drew-ritter.jpeg"
                            alt="Drew Ritter"
                        />
                        <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                            <div className="font-semibold text-gray-900">Drew Ritter</div>
                            <svg viewBox="0 0 2 2" width={3} height={3} aria-hidden="true" className="fill-gray-900">
                                <circle cx={1} cy={1} r={1} />
                            </svg>
                            <div className="text-gray-600">Owner of Advantage TeleMessaging, Inc.</div>
                        </div>
                    </figcaption>
                </figure>
            </div>
        </section>
    )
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
                {/*<div className=" flex flex-col gap-48px">*/}
                {/*<Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D', textAlign: 'center' }}>Answering services that trust us</Typography>*/}
                {/*/!*<Typography>Here are just a few answering services that trust Relay Hawk:</Typography>*!/*/}
                {/*<Box sx={{ display: 'flex', flexDirection: 'row', gap: '64px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>*/}
                {/*    <Box sx={{width: '200px'}}>*/}
                {/*        <Link href="https://www.ambscallcenter.com/">*/}
                {/*            <Image src="/images/customers/ambs.svg" alt="Ambs Call Center" layout="responsive" height={0} width={0}/>*/}
                {/*        </Link>*/}
                {/*    </Box>*/}
                {/*    <Box sx={{width: '200px'}}>*/}
                {/*        <Link href="https://www.advantagetelemessaging.com">*/}
                {/*            <Image src="/images/customers/atm.png" alt="Advantage TeleMessaging" layout="responsive" height={0} width={0}/>*/}
                {/*        </Link>*/}
                {/*    </Box>*/}
                {/*    <Box sx={{width: '200px'}}>*/}
                {/*        <Link href="https://asuperiorcontactcenter.com/">*/}
                {/*            <Image src="/images/customers/ascc.webp" alt="ASuperior Contact Center" layout="responsive" height={0} width={0}/>*/}
                {/*        </Link>*/}
                {/*    </Box>*/}
                {/*</Box>*/}
                {/*</div>*/}
                <Testimonial />
                {/*<LetsTalk />*/}
            </Box>
        </Box>
    )
}

function SectionProtect(){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingRight: '24px',  paddingLeft: '24px',
                maxWidth: '800px', gap: '24px'}} className="px-6 py-24 sm:py-32 lg:px-8">
                <Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D' }}>Protect your answering service</Typography>
                <Typography sx={{ fontSize: 20, fontWeight: 400, color: '#161A1D' }}>Relay Hawk provides a wide variety of security solutions to protect your answering service including risk assessments, vulnerability scanning, and penetration testing. Relay Hawk combines all of this into a single tool that will:</Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: '32px'}}>
                    <CheckItem>Identify and prioritize security issues</CheckItem>
                    <CheckItem>Automate the security checks</CheckItem>
                    <CheckItem>Monitor your systems for security issues on an ongoing basis</CheckItem>
                </Box>
                {/*<LetsTalk />*/}
            </Box>
        </Box>
    )
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Association of Teleservices International, Inc. (ATSI) Conference 2023 | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/event/atsi-2023" />
          <meta name="title" property="og:title" content="ATSI and Relay Hawk's Partnership" />
          <meta name="description" property="og:description" content="ATSI members can secure their business and receive an exclusive discount for Relay Hawk’s cybersecurity product focused on securing answering services." />
          <meta name="url" property="og:url" content="https://www.relayhawk.com/partnerships/atsi" />
          <meta name="image" property="og:image" content="https://www.relayhawk.com/images/atsi_relayhawk.png" />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="ATSI and Relay Hawk's Partnership" />
          <meta name="twitter:description" content="ATSI members can secure their business and receive an exclusive discount for Relay Hawk’s cybersecurity product focused on securing answering services." />
          <meta name="twitter:image" content="https://www.relayhawk.com/images/atsi_relayhawk.png" />
      </Head>
      <Box sx={{
          display: 'grid',
          gridTemplateRows: '5rem auto auto auto auto auto 10rem',
          alignItems: 'center'
      }} >
        <NavBar></NavBar>
        {/*  Contact section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}} >
            <div className=" flex flex-col items-center px-6 py-24 sm:py-32 lg:px-8 gap-64px max-w-[800px]">
                <div className=" flex flex-col gap-24px">
                    <Typography variant="h1" textAlign="center">ATSI + Relay Hawk’s Partnership</Typography>
                    <Typography variant="h2" textAlign="center">ATSI and Relay Hawk have partnered to provide a cybersecurity product tailored for answering services.</Typography>
                </div>
                <div className="flex flex-wrap justify-center gap-24px">
                    <Link href="https://meetings.hubspot.com/justin-massey/atsi-member-relay-hawk-intro">
                        <button className="h-full rounded-md border border-rh-blue-500 text-rh-blue-800 px-32px py-16px text-xl hover:bg-rh-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500">
                        Want more information?<br />Book a meeting now.
                        </button>
                    </Link>
                <Link href="https://buy.stripe.com/00gaHe8rxeh88GAdR1?prefilled_promo_code=ATSIMEMBER">
                    <button
                        // className=" bg-rh-green-600 shadow-[inset_0_1px_0_rgba(61,245,113,0.6),0_1px_3px_hsla(0,0%,0%,0.2)]"
                            className="rounded-md bg-rh-blue-500
                            px-32px py-16px
                            text-xl text-white
                            shadow-inner
                            {/*shadow-[inset 0 1px 0 rgba(255, 0, 0, 1)]*/}
                            shadow-[inset_0_1px_0_rgba(61,245,113,0.6),0_2px_3px_hsla(0,0%,0%,0.6)]
                            hover:bg-rh-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                    >
                        ATSI members receive a 10% discount.<br />Sign up now.
                    </button>
                </Link>
                </div>
            </div>
        </Box>
          {/*  value props */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'url(/images/operator-1.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover' }}>
              <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                      maxWidth: '800px', gap: '48px', color: '#ffffff', paddingRight: '24px',  paddingLeft: '24px' }} className="px-6 py-24 sm:py-32 lg:px-8">
                  <Typography sx={{ fontSize: 20, fontWeight: 400, color: '#F2F5F7' }}>In the answering service industry, Relay Hawk knows every call counts. We partner with you to identify ways to improve the security of your business without sacrificing uptime.</Typography>
                  <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '24px', color: '#ffffff' }}>
                      <Typography sx={{ fontSize: 30, fontWeight: 400 }}>We're here to help you with:</Typography>
                      <ValueProp name="Ransomware Protection" description="Prioritize changes to reduce the likelihood of a ransomware attack" />
                      <ValueProp name="Remote Operators" description="Address remote configuration issues before the attackers exploit them." />
                      <ValueProp name="Compliance" description="Meet security requirements like PCI and HIPAA with our continuous monitoring, vulnerability scanning, and penetration testing." />
                      <ValueProp name="Self Hosted TAS Systems" description="Identify security issues with your telecom software." />
                  </Box>
                  <Button href="https://meetings.hubspot.com/justin-massey/atsi-member-relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>
              </Box>
          </Box>
          <Testimonial />
          {/*<SectionSocialProof />*/}
          {/*  why section */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  background: 'url(/images/operator-2.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover'  }}>
              <Box sx={{ display: 'flex', flexDirection: 'row',}}>
                  <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start',  paddingRight: '24px',  paddingLeft: '24px',
                      maxWidth: '800px', gap: '48px', color: '#ffffff' }} className="px-6 py-24 sm:py-32 lg:px-8">
                      <Typography variant="h2" sx={{ fontWeight: '400' }}>Why Relay Hawk?</Typography>
                      <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px', color: '#ffffff' }}>
                          <ValueProp
                              name="We know the answering service industry."
                              description="Our founder has been working with answering services since 2007 and has presented at industry conferences such as ATSI and SNUG."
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
                      <Button href="https://meetings.hubspot.com/justin-massey/atsi-member-relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>
                  </Box>
              </Box>
          </Box>
          <SectionProtect />

          <Footer />
      </Box>
    </>
  )
}
