import Box from '@mui/material/Box';
import {Button, Typography} from "@mui/material";
import {Link} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"
import { useEffect } from 'react';


const useScript = url => {
    useEffect(() => {
        const script = document.createElement('script');

        script.src = url;
        script.async = true;

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        }
    }, [url]);
};

export default function Footer(){
    // Hubspot tracking cookie
    useScript('https://js.hs-scripts.com/22556410.js')
    return (
        <Box sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'row',
            backgroundColor: '#000000',
            color: "#ffffff",
            alignItems: "center"
        }}>
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                paddingLeft: "48px"
            }}>
            <Typography variant="text">Copyright 2023 Relay Hawk, Inc. | <Link href={"/legal"} variant="footerLink" underline="hover" color="white">Legal</Link></Typography>
            </Box>
        </Box>
    )
}