import Box from "@mui/material/Box";
import {Typography} from "@mui/material";
import EmailFormSubmission from "@/components/email-form-submission";
import * as React from "react";

export default function LandingPageHeader(props) {
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '48px', paddingBottom: '48px',
                maxWidth: '800px', gap: '24px'}}>
                <Typography variant="h1" textAlign="center">{props.title}</Typography>
                <Typography variant="h2" textAlign="center">{props.subtitle}</Typography>
                <EmailFormSubmission />
            </Box>
        </Box>
    )
}