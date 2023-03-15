import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Blog.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Alert, Button, FormGroup, IconButton, InputAdornment, Link, Typography} from "@mui/material";
import Footer from "@/components/footer";
import LogoWhite from "../components/logo-vertical-white.svg"
import {TextField} from "@mui/material";
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import BuildIcon from '@mui/icons-material/Build';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import * as React from 'react';
import Snackbar from '@mui/material/Snackbar';
import CloseIcon from '@mui/icons-material/Close';


export default function Home() {
  return (
    <>
      <Head>
        <title>How do security scams work? | Relay Hawk</title>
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
              <Box sx={{
                  width: "10rem",
                  alignItems: 'center',
                  display: 'flex',
                  flexDirection: 'column'
              }}>
                <LogoWhite />
              </Box>
                <Box sx={{ maxWidth: "80rem", textAlign: "center", color: "#ffffff" }}>
                    <Typography variant="h1">How do security scams work?</Typography>
                    <Typography>Security scams are on the rise. Prepare you and your employees by watching this short video on how security scams work.</Typography>
                  {/*<Typography sx={{ color: '#ffffff', textAlign:"center" }}>Relay Hawk helps secure your business without the business employing a full-time security engineer or spending thousands of dollars consulting with a cyber security expert. Request more information to stop security breaches before they happen.</Typography>*/}
                </Box>
                  {/*<Box sx={{ maxWidth: "80rem"}}>*/}
              <iframe src="https://player.vimeo.com/video/808424491?h=cb84fe9e09" width="640" height="360"
                      frameBorder="0" allow="autoplay; fullscreen; picture-in-picture" allowFullScreen></iframe>


          </Box>
          <Footer />
      </Box>
    </>
  )
}
