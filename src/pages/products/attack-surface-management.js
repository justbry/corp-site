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
    const PageTitle = "Attack Surface Management | Relay Hawk"
    const url = "https://www.relayhawk.com/products/attack-surface-management"
    const MetaTitle = "Attack Surface Management by Relay Hawk"
    const MetaDescription = "Learn how you can identify your attack surface with Relay Hawk."
    const MetaImage = ""
  return (
    <>
        <Head>
            <title>{PageTitle}</title>
            <link rel="canonical" href={url} />
            <MetaCards title={MetaTitle} description={MetaDescription} url={url} image={MetaImage} />
        </Head>
      <Box sx={{
          display: 'grid',
          gridTemplateRows: '5rem auto auto auto 10rem',
          alignItems: 'center'
      }} >
        <NavBar></NavBar>
        {/*  Contact section */}
        <LandingPageHeader
            title="Attack Surface Management"
            subtitle="Relay Hawk identifies services exposed to the Internet before the hackers do."
        />
          {/*  value props */}
          <LandingPageSection color="blue" >
              <p className="text-xl font-normal text-white">Attackers will find any system that is exposed to the Internet and attempt to exploit it to gain a foothold in your network. With Relay Hawk's Attack Surface Management product, Relay Hawk identifies what systems are exposed to the Internet before the hackers do.</p>
              <p className="text-xl font-normal text-white">Your internal network infrastructure may be exposed for a variety of reasons, including the following</p>
              <ul className="text-lg list-disc list-inside leading-loose">
                  <li>Troubleshooting an issues with your remote employees</li>
                  <li>Performing a system update and the firewall states are lost</li>
                  <li>Misconfiguring a firewall exposing a service that you expect to not be open to the Internet</li>
                  <li>Exposing a service that you think you need to expose, but should be behind a VPN</li>
              </ul>
              <p className="text-xl font-normal text-white">If your business manages a cloud environment like AWS, GCP, or Azure, your attack surface is different than traditional IT infrastructure. Monitoring a static list of IP addresses is not possible and you must keep track of a variety of different publicly available services including</p>
              <ul className="text-lg list-disc list-inside leading loose">
                  <li>API Gateways</li>
                  <li>Load Balancers</li>
                  <li>Dynamic IP Addresses</li>
              </ul>
              <p className="text-xl font-normal text-white">With Relay Hawk's Attack Surface Management product, you can ensure that your business only exposes the services to the Internet that should be open to the Internet.</p>
              <Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>
          </LandingPageSection>
          <LandingPageSection>
              <Typography sx={{ fontSize: 30, fontWeight: 400, color: '#161A1D', textAlign: 'center' }}>Businesses that trust us</Typography>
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
      </Box>
    </>
  )
}
