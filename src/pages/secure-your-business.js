import Head from 'next/head'
import Box from "@mui/material/Box";
import {Alert, Button, FormGroup, IconButton, InputAdornment, Link, Typography} from "@mui/material";
import Footer from "@/components/footer";
import LogoWhite from "../components/logo-vertical-white.svg"
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import AllInclusiveIcon from '@mui/icons-material/AllInclusive';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import * as React from 'react';
import Snackbar from '@mui/material/Snackbar';
import CloseIcon from '@mui/icons-material/Close';
import EmailFormSubmissiononDark from "@/components/email-form-submission-on-dark";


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
        <title>Secure Your Business | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/secure-your-business" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="align-center">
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
                <Box sx={{ maxWidth: "80rem" }}>
                  <Typography sx={{ color: '#ffffff', textAlign:"center" }}>Relay Hawk helps secure your business without the business employing a full-time security engineer or spending thousands of dollars consulting with a cyber security expert. Request more information to stop security breaches before they happen.</Typography>
                </Box>
                  {/*<Box sx={{ maxWidth: "80rem"}}>*/}
              <EmailFormSubmissiononDark />
          </Box>
          <Box sx={{ backgroundColor: '#ffffff', display: "flex", flexDirection: "column", alignItems: "center", paddingTop: '3rem', paddingBottom: '3rem' }}>
              <Typography variant="h1" sx={{ textAlign: 'center' }}>What's included</Typography>
              <Box sx={{ display: "flex", flexWrap: 'wrap', justifyContent: 'center'  }}>
                  <Box sx={{ padding: '2rem', width: '20rem', alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: "column" }}>
                      <VerifiedUserIcon sx={{ color: '#0c5394', width: 100, height: 100 }}></VerifiedUserIcon>
                      <Typography variant="h2" sx={{ fontWeight: 'bold', paddingTop:'10px', textAlign: 'center', }}>Security Recommendations</Typography>
                      <Typography sx={{ textAlign: 'center', paddingTop: '10px' }}>Relay Hawk provides actionable recommendations to secure your business.</Typography>
                  </Box>
                  <Box sx={{ padding: '2rem', width: '20rem', alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: "column" }}>
                      <AllInclusiveIcon sx={{ color: '#0c5394', width: 100, height: 100 }}></AllInclusiveIcon>
                      <Typography variant="h2" sx={{ fontWeight: 'bold', paddingTop:'10px', textAlign: 'center', }}>Continuous Monitoring</Typography>
                      <Typography sx={{ textAlign: 'center', paddingTop: '10px' }}>Relay Hawk scans your online presence daily to ensure you are notified of any issues ASAP.</Typography>
                  </Box>
                  <Box sx={{ padding: '2rem', width: '20rem', alignItems: 'center', justifyContent: 'center', display: 'flex', flexDirection: "column" }}>
                      <AutoFixHighIcon sx={{ color: '#0c5394', width: 100, height: 100 }}></AutoFixHighIcon>
                      <Typography variant="h2" sx={{ fontWeight: 'bold', paddingTop:'10px', textAlign: 'center',}}>No technical expertise is necessary</Typography>
                      <Typography sx={{ textAlign: 'center', paddingTop: '10px' }}>You will not need a security expert to get started or to interpret Relay Hawk's recommendations.</Typography>
                  </Box>
              </Box>
          </Box>
          <Snackbar
              open={open}
              autoHideDuration={6000}
              onClose={handleClose}
              action={action}
          >
              <Alert severity="success">Thank you for your interest in Relay Hawk. We will be in touch soon.</Alert>
          </Snackbar>

          <Footer />
      </div>
    </>
  )
}
