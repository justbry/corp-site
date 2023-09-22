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
    const PageTitle = "Website Monitoring | Relay Hawk"
    const url = "https://www.relayhawk.com/products/website-monitoring"
    const MetaTitle = "Website Monitoring by Relay Hawk"
    const MetaDescription = "Get notified when websites go offline, your SSL certificates are about to expire, or your security settings are incorrect."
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
          gridTemplateRows: '5rem auto auto auto auto auto 10rem',
          alignItems: 'center'
      }} >
        <NavBar></NavBar>
        {/*  Contact section */}
        <LandingPageHeader
            title="Website Monitoring"
            subtitle="Relay Hawk monitors your website's availability, SSL certificates, and SSL configurations."
        />
          {/*  value props */}
          <LandingPageSection color="blue" >
              <p className="text-2xl text-rh-white">Website availability monitoring</p>
              <p className="text-xl font-normal text-white">Relay Hawk monitors your websites and notifies you when they go offline before your customers send you a message. Relay Hawk monitors your websites, including your company website used for marketing and your customer portal.</p>
              <p className="text-xl font-normal text-white">Relay Hawk supports turn-key integrations, so you can start monitoring your site in less than five minutes.</p>
              <Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" variant="contained" color="white" size="large">Schedule a call</Button>
          </LandingPageSection>
          <LandingPageSection >
              <p className="text-2xl text-rh-neutral-900">SSL expiration monitoring</p>
              <p className="text-xl font-normal text-rh-neutral-900">Your business may manage multiple domains or subdomains, and your IT team must manually renew each SSL certificate. Your sales prospects and customers will receive a warning in their browser if they visit a site with an expired certificate. Relay Hawk can monitor your websites, notify you before your SSL certificates will expire, and make recommendations on automating this process.</p>
          </LandingPageSection>
          <LandingPageSection color="blue" >
              <p className="text-2xl text-white">Insecure TLS/SSL configurations</p>
              <p className="text-xl font-normal text-white">Relay Hawks website monitoring tool can identify security misconfigurations with how your business has configured your HTTPS website. Relay Hawk runs checks to identify SSL issues like the following,</p>
              <ul className="text-lg list-disc list-inside leading-loose">
                  <li>Is your website running an outdated SSL version like SSLv3?</li>
                  <li>Is your website exploitable with a known TLS attack (e.g. Heartbleed, POODLE)?</li>
                  <li>Is your website running insecure cipher suites (e.g. RC4)?</li>
              </ul>
              <p className="text-xl font-normal text-white">Don’t fret if all of the previous security jargon is unfamiliar. Relay Hawk provides clear recommendations for you and your IT team so you can resolve the vulnerabilities without being a security expert.</p>
          </LandingPageSection>
          <LandingPageSection>
              <p className="text-2xl text-rh-neutral-900">Businesses that trust us</p>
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
