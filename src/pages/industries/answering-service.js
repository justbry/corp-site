import Head from 'next/head'
import Image from 'next/image'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Button, TextField, Typography} from "@mui/material";
import Footer from "@/components/footer";
import * as React from "react";
import CheckIcon from '@mui/icons-material/Check';
import Link from "@mui/material/Link";
import EmailFormSubmission from "@/components/email-form-submission";
import { DEFAULT_MEETING_LINK } from "@/constants/meetingLinks";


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

export default function Home() {
  return (
    <>
      <Head>
        <title>Cybersecurity Solutions for Answering Services | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/industrices/answering-service" />
          <meta name="title" property="og:title" content="Cybersecurity Solutions for Answering Services" />
          <meta name="description" property="og:description" content="Read how Relay Hawk secures answering services" />
          <meta name="url" property="og:url" content="https://www.relayhawk.com/industries/answering-service" />
          <meta name="image" propergty="og:image" content="https://www.relayhawk.com/images/industry-answering-service.png" />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="Cybersecurity Solutions for Answering Services" />
          <meta name="twitter:description" content="Read how Relay Hawk secures answering services" />
          <meta name="twitter:image" content="https://www.relayhawk.com/images/industry-answering-service.png" />
      </Head>
        <NavBar></NavBar>
        {/*  Contact section */}
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            {/*<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '48px', paddingBottom: '48px',*/}
            {/*maxWidth: '800px', gap: '24px'}}>*/}
            <div className="flex flex-col items-center pt-48px pb-48px max-w-screen-md gap-6 px-24px">
            <Typography variant="h1" textAlign="center">Keep the attackers at bay</Typography>
                <Typography variant="h2" textAlign="center">Relay Hawk can help secure your answering service</Typography>
                <EmailFormSubmission>Let's talk</EmailFormSubmission>
            {/*</Box>*/}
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
                  <Button href={DEFAULT_MEETING_LINK} variant="contained" color="white" size="large">Schedule a call</Button>
              </Box>
          </Box>
          {/*  partner section */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',  paddingRight: '24px',  paddingLeft: '24px',
                  maxWidth: '800px', gap: '24px'}}>
                  <Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D' }}>Protect your answering service</Typography>
                  <Typography sx={{ fontSize: 20, fontWeight: 400, color: '#161A1D' }}>Relay Hawk provides a wide variety of security solutions to protect your answering service including risk assessments, vulnerability scanning, and penetration testing. Relay Hawk combines all of this into a single tool that will:</Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: '32px'}}>
                      <CheckItem>Prioritize the most important security issues</CheckItem>
                      <CheckItem>Automate the security checks</CheckItem>
                      <CheckItem>Update you on a weekly basis</CheckItem>
                  </Box>
              </Box>
          </Box>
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
                      <Button href={DEFAULT_MEETING_LINK} variant="contained" color="white" size="large">Schedule a call</Button>
                  </Box>
              </Box>
          </Box>
          {/*  social proof */}
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  backgroundColor: '#ffffff'  }}>
              <Box sx={{  display: 'flex', flexDirection: 'column', paddingTop: '48px', paddingBottom: '48px',  paddingRight: '24px',  paddingLeft: '24px',
                  maxWidth: '800px', gap: '48px'}}>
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
              </Box>
          </Box>


          <Footer />
    </>
  )
}
