import Head from 'next/head'
import Image from 'next/image'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Button, TextField, Typography} from "@mui/material";
import Footer from "@/components/footer";
import * as React from "react";
import Link from "@mui/material/Link";
import LandingPageHeader from "@/components/landing-page-header";
import LandingPageSection from "@/components/landing-page-section";
import MetaCards from "@/components/meta-cards";


export default function Home() {
    const PageTitle = "Penetration Testing | Relay Hawk"
    const url = "https://www.relayhawk.com/products/penetration-testing"
    const MetaTitle = "Penetration Testing by Relay Hawk"
    const MetaDescription = "Learn how you can identify vulnerabilities with Relay Hawk's penetration testing."
    const MetaImage = ""
  return (
    <>
        <Head>
            <title>{PageTitle}</title>
            <link rel="canonical" href={url} />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <MetaCards title={MetaTitle} description={MetaDescription} url={url} image={MetaImage} />
        </Head>
      <div className="w-full">
        <NavBar></NavBar>
        {/*  Contact section */}
        <LandingPageHeader
            title="Penetration Testing"
            subtitle="Don't be the victim of the next breach. Relay Hawk's penetration testers identify vulnerabiliites before the attackers exploit them and steal your customer's data."
        />
          {/*  value props */}
          <LandingPageSection color="blue" >
              <p className="text-xl font-normal text-white">Do you know how the attackers will steal your customer's data? </p>
              <p className="text-xl font-normal text-white">Attackers can gain a foothold in your network by any of the following</p>
              <ul className="text-xl list-disc list-inside leading-loose">
                  <li>Exploiting a vulnerability on your website</li>
                  <li>Tricking an employee to download malicious software</li>
                  <li>Compromising an employee's user credentials</li>
                  <li>Identifying a misconfigured system on the Internet</li>
              </ul>
              <p className="text-xl font-normal text-white">To reduce the likelihood of exploitation, Relay Hawk's penetration testers will</p>
              <ul className="text-xl list-disc list-inside leading-loose">
                  <li>Identify the vulnerabilities on your website before the hackers do</li>
                  <li>See what an attacker can do next after running malicious software on an employee's computer</li>
                  <li>Determine what the attacker can compromise with an employee's credentials</li>
                  <li>Ensure all systems exposed to the Internet are properly configured</li>
              </ul>
              {/*<p className="text-xl font-normal text-white">Relay Hawk's penetration tests uncover vulnerabilities you are unaware of so you can fix them before the hackers exploit them.</p>*/}
              <Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>
          </LandingPageSection>
          <LandingPageSection>
              <Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D', textAlign: 'center' }}>Businesses that trust Relay Hawk</Typography>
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
          </LandingPageSection>
          <Footer />
      </div>
    </>
  )
}
