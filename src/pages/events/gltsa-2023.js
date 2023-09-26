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

// function LetsTalk(){
//     return (
//         <Box className=" flex flex-col justify-start items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
//             <div className="relative w-[100%]">
//                 <label htmlFor="email"
//                        className="absolute -top-2 left-2 inline-block bg-rh-neutral-900 px-1 text-xs font-medium text-white">E-mail</label>
//                 <input type="text" name="email" id="email"
//                        className="block w-full rounded-md border-0 py-1.5 text-rh-neutral-100 shadow-sm ring-1 ring-inset ring-rh-neutral-300 placeholder:text-rh-neutral-400 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 sm:text-sm sm:leading-6 bg-rh-neutral-900"
//                        placeholder="user@contoso.com"
//                        {...register("email", {
//                            required: true,
//                            pattern: {
//                                value: /\S+@\S+\.\S+/,
//                                message: "This does not look like a valid email address."
//                            }
//                        })}
//                 />
//                 {errors.email &&
//                     <div className=" text-rh-red-200">
//                         {errors.email.message}
//                     </div>
//                 }
//             </div>
//             <Button
//                 type="submit"
//             >
//                 Let's Talk
//             </Button>
//         </Box>
//     )
// }

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    function onSubmit() {
        setSubmitted(true)
    }
    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/gltsa-2023">here</a>.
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

function SectionHowDoesItWork(){
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col items-start max-w-screen-md gap-24px py-48px">
                <p className="text-3xl font-normal text-black">How does Relay Hawk's TAS Security Starter Package work?</p>
                <div className="flex flex-col gap-32px">
                    <CheckItem>
                        <span className="font-semibold">See what the hackers see.</span> Relay Hawk’s attack surface management product will monitor what the hackers can see about your company and notify you of any changes.
                    </CheckItem>
                    <CheckItem>
                        <span className="font-semibold">Discover insecure systems.</span> Relay Hawk’s continuous vulnerability scanning and penetration testing services will discover security issues before the hackers do.
                    </CheckItem>
                    <CheckItem>
                        <span className="font-semibold">Identify website issues.</span> Relay Hawk’s Website Monitoring product will monitor your websites, including your customer portal, and notify you when your SSL certificates will expire or if your configuration is insecure.
                    </CheckItem>
                </div>
            </div>
        </div>

    )
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Great Lake TeleServices Association  (GLTSA) Conference 2023 | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/event/gltsa-2023" />
          <meta name="title" property="og:title" content="Great Lake TeleServices Association (GLTSA) Conference 2023" />
          <meta name="description" property="og:description" content="Learn about Relay Hawk's exclusive offer for GLTSA attendees." />
          <meta name="url" property="og:url" content="https://www.relayhawk.com/event/gltsa-2023" />
          {/* todo: add image */}
          {/*<meta name="image" property="og:image" content="https://www.relayhawk.com/images/gltsa_relayhawk.png" />*/}
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="Great Lake TeleServices Association (GLTSA) Conference 2023" />
          <meta name="twitter:description" content="Learn about Relay Hawk's exclusive offer for GLTSA attendees." />
          {/* todo: add image */}
          {/*<meta name="twitter:image" content="https://www.relayhawk.com/images/snug_relayhawk.png" />*/}
      </Head>
        <div className="w-full">
        <NavBar></NavBar>
        {/*  Contact section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            <div className=" flex flex-col items-center py-64px px-16px gap-64px max-w-[800px]">
                <div className=" flex flex-col gap-24px">
                    <Typography variant="h1" textAlign="center">Welcome to GLTSA 2023!</Typography>
                    <Typography variant="h2" textAlign="center">Relay Hawk is offering a 10% discount if you sign up for the TAS Security Starter Package before Oct 31.</Typography>
                </div>
                <div className="flex flex-wrap justify-center gap-24px">
                    <Link href="https://meetings.hubspot.com/justin-massey/gltsa-2023">
                        <button className="h-full rounded-md border border-rh-blue-500 text-rh-blue-800 px-32px py-16px text-xl hover:bg-rh-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500">
                            Want more information?<br />Book a meeting now.
                        </button>
                    </Link>
                    <Link href="https://buy.stripe.com/14kbLi4bhc903mg4gjprefilled_promo_code=GLTSA2023">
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
                            Want to receive your 10% discount?<br />Sign up now.
                        </button>
                    </Link>
                </div>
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
                  <Button href="https://meetings.hubspot.com/justin-massey/gltsa-2023" variant="contained" color="white" size="large">Schedule a call</Button>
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
                      <Button href="https://meetings.hubspot.com/justin-massey/gltsa-2023" variant="contained" color="white" size="large">Schedule a call</Button>
                  </Box>
              </Box>
          </Box>
          <SectionHowDoesItWork />

          <Footer />
        </div>
    </>
  )
}
