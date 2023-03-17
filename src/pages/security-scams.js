import Head from 'next/head'
import Box from "@mui/material/Box";
import {Alert, Button, FormGroup, IconButton, InputAdornment, Link, Typography} from "@mui/material";
import Footer from "@/components/footer";
import LogoWhite from "../components/logo-vertical-white.svg"
import * as React from 'react';


export default function Home() {
  return (
    <>
      <Head>
        <title>How do security scams work? | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/security-scams" />
        <meta name="description" content="Security scams are on the rise. Prepare you and your employees by watching this short video on how security scams work." />

          <meta name="url" property="og:url" content="https://www.relayhawk.com/security-scams" />
          <meta name="image" property="og:image" content="https://www.relayhawk.com/_next/image?url=%2Fsecurity_center_code0x268d3.png&w=640&q=75" />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="How do security scams work?" />
          <meta name="twitter:description" content="Learn how to prepare you and your employees for security scams by watching this short video." />
          <meta name="twitter:image" content="https://www.relayhawk.com/_next/image?url=%2Fsecurity_center_code0x268d3.png&w=640&q=75" />

      </Head>
      <Box sx={{
          display: 'grid',
          gridTemplateRows: 'auto auto 10rem',
          alignItems: 'center',
      }} >
          <Box sx={{
              backgroundColor: '#0c5394',
              display: 'grid',
              gridTemplateRows: 'auto auto auto',
              flexDirection: 'column',
              alignItems: 'center',
              paddingBottom: '5rem',
              rowGap: '3rem',
              padding: '2rem',
              justifyItems: 'center'
          }}>
              <Link href="/"><Box sx={{
                  width: "10rem",
                  alignItems: 'center',
                  display: 'flex',
                  flexDirection: 'column'
              }}>
                  <LogoWhite></LogoWhite>
              </Box></Link>
                <Box sx={{ maxWidth: "80rem", textAlign: "center", color: "#ffffff" }}>
                    <Typography variant="h1">How do security scams work?</Typography>
                    <Typography>Security scams are on the rise. Prepare you and your employees by watching this short video on how security scams work.</Typography>
                </Box>
              <iframe src="https://player.vimeo.com/video/808424491?h=cb84fe9e09" width="640" height="360"
                      frameBorder="0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen></iframe>

          </Box>
          <Footer />
      </Box>
    </>
  )
}
