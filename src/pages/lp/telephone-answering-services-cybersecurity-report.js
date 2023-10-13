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
import Link from "@mui/material/Link";
import {useForm} from "react-hook-form";

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const onSubmit = async (data) => {
        try {
            // Add your form submission logic here
            // Example: You can send the form data to HubSpot
            // await sendFormToHubSpot(data);

            // Set submitted to true
            setSubmitted(true);
        } catch (error) {
            console.error(error);
        }
    };

    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you for requesting the report! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className="text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.
            </div>
        );
    } else {
        return (
            <form name="2023TASCyberSecurityReport" className="flex flex-row justify-center items-start gap-2 w-full" onSubmit={handleSubmit(onSubmit)}>
                <div className="relative w-1/2 max-w-[300px]">
                    <label htmlFor="email" className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
                        E-mail
                    </label>
                    <input
                        type="text"
                        name="email"
                        id="email"
                        className="block w-full rounded-md border-0 py-3 text-rh-neutral-900 h-12 sm:text-sm sm:leading-6 bg-white shadow-sm ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 placeholder:text-rh-neutral-400"
                        placeholder="your.name@answeringservice.com"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "This does not look like a valid email address."
                            }
                        })}
                    />
                    {errors.email && (
                        <div className="text-rh-red-200">
                            {errors.email.message}
                        </div>
                    )}
                </div>
                <button
                    type="submit"
                    className="rounded-md bg-rh-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                >
                    Request the Report
                </button>
            </form>
        );
    }
}

// function LetsTalk(props) {
//     const [submitted, setSubmitted] = React.useState(false);
//     const { register, handleSubmit, formState: { errors }, reset } = useForm();
//
//     function onSubmit() {
//         setSubmitted(true)
//     }
//     if (submitted) {
//         return (
//             <div className="text-rh-neutral-900 text-center">
//                 Thank you for requesting the report! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.
//             </div>
//         )
//     } else {
//         return (
//             <Box className=" flex flex-row justify-center items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
//                 <div className="relative w-[300px]">
//                     <label htmlFor="email"
//                            className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
//                         E-mail
//                     </label>
//                     <input type="text" name="email" id="email"
//                            className="block w-full rounded-md border-0 py-12px text-rh-neutral-900 h-48px
//                            sm:text-sm
//                            sm:leading-6 bg-white
//                            shadow-sm
//                            ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400
//                            placeholder:text-rh-neutral-400"
//                            placeholder="your.name@answeringservice.com"
//                            {...register("email", {
//                                    required: true,
//                                    pattern: {
//                                        value: /\S+@\S+\.\S+/,
//                                        message: "This does not look like a valid email address."
//                                    }
//                                }
//                            )}
//                     />
//                     {errors.email &&
//                         <div className=" text-rh-red-200">
//                             {errors.email.message}
//                         </div>
//                     }
//                 </div>
//                 <button type="submit"
//                         className="rounded-md bg-rh-blue-500 px-16px py-12px
//                         text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600
//                         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
//                         focus-visible:outline-rh-blue-500
//                         h-48px
//                         ">
//                     Request the Report
//                 </button>
//             </Box>
//         )
//     }
// }

function ValueProp(props){
    return (
        <Box>
            <Typography sx={{ fontSize: 24, fontWeight: 400 }}>{props.name}</Typography>
            {/*<Typography sx={{ fontSize: 18, fontWeight: 400, color: '#ECF8FE' }}>{props.description}</Typography>*/}
            <Typography sx={{ fontSize: 18, fontWeight: 400, color: '#F2F5F7' }}>{props.description}</Typography>
            {/*<Typography sx={{ fontSize: 18, fontWeight: 400, color: '#CFD9E3' }}>{props.description}</Typography>*/}
        </Box>
    )
}

function CheckItem({children}){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', color: '#2B333B'  }}>
            <CheckIcon color={"primary"}></CheckIcon>
            <p className="text-lg text-rh-neutral-900">{children}</p>
        </Box>
    )
}

export default function Home() {
    const stats = [
        { id: 1, name: 'Telephone Answering Services Surveyed', value: '100+' },
        { id: 2, name: 'Information Technology Systems Reviewed', value: '2,500+' },
        { id: 3, name: 'Critical Security Issues Identified', value: '15' },
    ]
  return (
    <>
      <Head>
        <title>2023 Answering Service Cybersecurity Report | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/lp/telephone-answering-services-cybersecurity-report" />
          <meta name="title" property="og:title" content="2023 Answering Service Cybersecurity Report by Relay Hawk" />
          <meta name="description" property="og:description" content="See how your answering service's cybersecurity compares to the rest of the industry." />
          <meta name="url" property="og:url" content="https://www.relayhawk.com/lp/telephone-answering-services-cybersecurity-report" />
          {/* todo: add image*/}
          {/*<meta name="image" propergty="og:image" content="https://www.relayhawk.com/images/industry-answering-service.png" />*/}
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="2023 Answering Service Cybersecurity Report by Relay Hawk" />
          <meta name="twitter:description" content="See how your answering service's cybersecurity compares to the rest of the industry." />
          {/* todo: add image*/}
          <meta name="twitter:image" content="https://www.relayhawk.com/images/industry-answering-service.png" />
      </Head>
      <div>
        <NavBar></NavBar>
        {/*  Contact section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            {/*<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '48px', paddingBottom: '48px',*/}
            {/*maxWidth: '800px', gap: '24px'}}>*/}
            <div className="flex flex-col items-center pt-128px pb-128px max-w-screen-lg gap-32px px-12px">
                <h1 className="text-5xl font-bold tracking-tight text-rh-neutral-900 sm:text-5xl text-center">Relay Hawk's 2023 Answering Service Cybersecurity Report</h1>
                <p className="text-2xl leading-8 text-rh-neutral-800 text-center">See how your answering service compares to the rest of the industry.</p>
                {/*<Typography variant="h2" textAlign="center">See how your answering service compares to the rest of the industry.</Typography>*/}
                <LetsTalk />
            </div>
            {/*</Box>*/}
        </Box>
          {/*  value props */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover' }}>
              <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',
                      maxWidth: '800px', gap: '48px', color: '#ffffff', paddingRight: '24px',  paddingLeft: '24px' }}>
                  <div className="mx-auto max-w-7xl px-6 lg:px-8">
                      <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
                          {stats.map((stat) => (
                              <div key={stat.id} className="mx-auto flex max-w-xs flex-col gap-y-4">
                                  <dt className="text-base leading-7 text-rh-neutral-200">{stat.name}</dt>
                                  <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">{stat.value}</dd>
                              </div>
                          ))}
                      </dl>
                  </div>
                  {/*<Typography sx={{ fontSize: 20, fontWeight: 400, color: '#F2F5F7' }}>In the answering service industry, we know every call counts. Relay Hawk helps you identify ways to improve the security of your business without sacrificing uptime.</Typography>*/}
                  {/*<Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '24px', color: '#ffffff' }}>*/}
                  {/*    <Typography sx={{ fontSize: 30, fontWeight: 400 }}>We're here to help you with:</Typography>*/}
                  {/*    <ValueProp name="Ransomware Protection" description="Prioritize changes to reduce the likelihood of a ransomware attack" />*/}
                  {/*    <ValueProp name="Remote Operators" description="Address remote configuration issues before the attackers exploit them." />*/}
                  {/*    <ValueProp name="Compliance" description="Meet security requirements like PCI and HIPAA with our continuous monitoring, vulnerability scanning, and penetration testing." />*/}
                  {/*    <ValueProp name="Self Hosted TAS Systems" description="Identify security issues with your telecom software." />*/}
                  {/*</Box>*/}
                  {/*<Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>*/}
              </Box>
          </Box>
          {/*  partner section */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',  paddingRight: '24px',  paddingLeft: '24px',
                  maxWidth: '800px', gap: '24px'}}>

                  <h1 className="mt-2 text-3xl font-bold tracking-tight text-rh-neutral-900 sm:text-4xl">Learn about TAS specific cybersecurity challenges</h1>
                  <p className="mt-6 text-xl leading-8">
                      Our latest report, "2023 Answering Service Cybersecurity Report" is a comprehensive look at the state of cybersecurity in the answering service industry. As cybersecurity threats continue to evolve, it's important for answering services to stay ahead of the curve. This report will help you understand how your answering service compares to others in the industry and what you can do to improve your security posture.
                  </p>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '32px'}}>
                      <CheckItem>You'll learn how other answering services are being compromised</CheckItem>
                      <CheckItem>You'll learn some simple steps on how to secure your answering service</CheckItem>
                      <CheckItem>You'll learn what you should do to prepare for the future of cybersecurity</CheckItem>
                  </Box>
              </Box>
          </Box>



          <Footer />
      </div>
    </>
  )
}
