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
    const [open, setOpen] = React.useState(false);

    const handleClick = () => {
        event.preventDefault();
        setOpen(true);
    };

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') {
            return;
        }

        setOpen(false);
    };

    const action = (
        <React.Fragment>
            <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleClose}
            >
                <CloseIcon fontSize="small" />
            </IconButton>
        </React.Fragment>
    );



  return (
    <>
      <Head>
        <title>How do security scams work? | Relay Hawk</title>
        <meta name="description" content="Security scams are on the rise. Prepare you and your employees by watching this short video on how security scams work." />

          <meta name="url" property="og:url" content="https://www.relayhawk.com/security-scams" />
          {/*<meta name="image" property="og:image" content="https://corp-site-git-main-relay-hawk.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwhy-would-a-hacker-target-my-business.d02207e2.png&w=1920&q=75" />*/}
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="How do security scams work?" />
          <meta name="twitter:description" content="Learn how to prepare you and your employees for security scams by watching this short video." />
          {/*<meta name="twitter:image" content="https://corp-site-git-main-relay-hawk.vercel.app/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fwhy-would-a-hacker-target-my-business.d02207e2.png&w=1920&q=75" />*/}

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
          {/*<Box sx={{ backgroundColor: '#ffffff', display: "flex", flexDirection: "column", alignItems: "center", paddingTop: '3rem', paddingBottom: '3rem' }}>*/}
          {/*    <Typography variant="h1" sx={{ textAlign: 'center' }}>What's included</Typography>*/}
          {/*    <Box sx={{ display: "flex", flexWrap: 'wrap', justifyContent: 'center'  }}>*/}
          {/*        <Box sx={{ padding: '2rem', width: '20rem', alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: "column" }}>*/}
          {/*            <VerifiedUserIcon sx={{ color: '#0c5394', width: 100, height: 100 }}></VerifiedUserIcon>*/}
          {/*            <Typography variant="h2" sx={{ fontWeight: 'bold', paddingTop:'10px', textAlign: 'center', }}>Security Recommendations</Typography>*/}
          {/*            <Typography sx={{ textAlign: 'center', paddingTop: '10px' }}>Relay Hawk provides actionable recommendations to secure your business.</Typography>*/}
          {/*        </Box>*/}
          {/*        <Box sx={{ padding: '2rem', width: '20rem', alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: "column" }}>*/}
          {/*            <AllInclusiveIcon sx={{ color: '#0c5394', width: 100, height: 100 }}></AllInclusiveIcon>*/}
          {/*            <Typography variant="h2" sx={{ fontWeight: 'bold', paddingTop:'10px', textAlign: 'center', }}>Continuous Monitoring</Typography>*/}
          {/*            <Typography sx={{ textAlign: 'center', paddingTop: '10px' }}>Relay Hawk scans your online presence daily to ensure you are notified of any issues ASAP.</Typography>*/}
          {/*        </Box>*/}
          {/*        <Box sx={{ padding: '2rem', width: '20rem', alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: "column" }}>*/}
          {/*            <AutoFixHighIcon sx={{ color: '#0c5394', width: 100, height: 100 }}></AutoFixHighIcon>*/}
          {/*            <Typography variant="h2" sx={{ fontWeight: 'bold', paddingTop:'10px', textAlign: 'center',}}>No technical expertise is necessary</Typography>*/}
          {/*            <Typography sx={{ textAlign: 'center', paddingTop: '10px' }}>You will not need a security expert to get started or to interpret Relay Hawk's recommendations.</Typography>*/}
          {/*        </Box>*/}
          {/*    </Box>*/}

          {/*</Box>*/}
          <Snackbar
              open={open}
              autoHideDuration={6000}
              onClose={handleClose}
              action={action}
          >
              <Alert severity="success">Thank you for your interest in Relay Hawk. We will be in touch soon.</Alert>
          </Snackbar>

          <Footer />
      </Box>
    </>
  )
}
