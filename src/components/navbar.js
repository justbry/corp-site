import Box from '@mui/material/Box';
import {Button} from "@mui/material";
import {Link} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"


export default function NavBar(){
    return (
        <Box sx={{
            width: '100%',
            position: 'sticky',
            top: '0',
            backgroundColor: '#ffffff'
        }}>
            <Box sx={{
                paddingTop: ".5rem",
                paddingBottom: ".5rem",
                marginLeft: 'auto',
                marginRight: 'auto',
                maxWidth: '1300px',
                width: '80rem',
                display: "flex",
                alignItems: "center",
            }}>
                {/* width wasn't working on LogoBlue, so I added a box */}
                <Box sx={{ width: "15rem" }}>
                    <LogoBlue></LogoBlue>
                </Box>

                <Box sx={{ marginLeft: "auto", alignItems: "center" }}>
                    <Link href={"/"} underline="hover" sx={{ paddingRight:'1rem' }}>Home</Link>
                    <Link href={"/blog"} underline="hover" sx={{ paddingRight:'1rem' }}>Blog</Link>
                    <Link href={"/"} underline="hover" sx={{ paddingRight:'1rem' }}>Pricing</Link>
                    <Link href={"https://app.relayhawk.com/signup"} underline="hover" sx={{ paddingRight:'1rem' }}>Sign In</Link>
                </Box>
                <Box sx={{ paddingLeft:"2rem" }}><Button variant="contained" >Sign Up</Button></Box>
            </Box>
        </Box>
    )
}