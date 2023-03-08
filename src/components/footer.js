import Box from '@mui/material/Box';
import {Button} from "@mui/material";
import {Link} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"

export default function Footer(){
    return (
        <Box sx={{
            display: 'flex',
            padding: '5rem',
            backgroundColor: '#000000',
            color: "#ffffff"
        }}>
            Copyright 2023 Relay Hawk, Inc.
        </Box>
    )
}