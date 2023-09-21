import Box from "@mui/material/Box";
import * as React from "react";

export default function LandingPageSection({children, ...props}) {
    let boxShadow;
    let background;
    if (props.color === 'blue') {
        boxShadow = 'inset 0 0 0 1000px rgba(12,83,148,.95)'
    }
    if (props.background) {
        background = props.background
    }
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: background, boxShadow: boxShadow, backgroundSize: 'cover' }}>
            <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',
                maxWidth: '800px', gap: '48px', color: '#ffffff', paddingRight: '24px',  paddingLeft: '24px' }}>
                {children}
            </Box>
        </Box>
    )
}