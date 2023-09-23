import Box from "@mui/material/Box";
import {Typography} from "@mui/material";
import EmailFormSubmission from "@/components/email-form-submission";
import * as React from "react";

export default function LandingPageHeader(props) {
    return (
        <div className="flex flex-column justify-center align-center px-24px">
            <div className="flex flex-col items-center py-48px max-w-screen-md gap-32px">
                <Typography variant="h1" textAlign="center">{props.title}</Typography>
                <Typography variant="h2" textAlign="center">{props.subtitle}</Typography>
                <EmailFormSubmission />
            </div>
        </div>
    )
}