import Box from '@mui/material/Box';
import {Button, Typography} from "@mui/material";
import {Link} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"

export default function Footer(){
    return (
        <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            padding: '5rem',
            backgroundColor: '#000000',
            color: "#ffffff"
        }}>
            <Typography variant="text">Copyright 2023 Relay Hawk, Inc. | <Link href={"/legal"} variant="footerLink" underline="hover" color="white">Legal</Link></Typography>
            <script type="text/javascript" id="hs-script-loader" async defer src="//js.hs-scripts.com/22556410.js"></script>
        </Box>
    )
}