import Box from '@mui/material/Box';
import {Button} from "@mui/material";
import {Link} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"
import useMediaQuery from '@mui/material/useMediaQuery';
import MenuIcon from '@mui/icons-material/Menu';


function FullNavBar(){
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
                // width: '80rem',
                display: "flex",
                alignItems: "center",
            }}>
                {/* width wasn't working on LogoBlue, so I added a box */}
                <Box sx={{ width: "15rem" }}>
                    <LogoBlue></LogoBlue>
                </Box>
                <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    width: "100%"
                }}>
                    <Box sx={{ alignItems: "center" }}>
                        <Link href={"/"} underline="hover" variant="navLink">Home</Link>
                        <Link href={"/blog"} underline="hover" variant="navLink">Blog</Link>
                        <Link href={"/pricing"} underline="hover" variant="navLink">Pricing</Link>
                        <Link href={"https://app.relayhawk.com/login"} underline="hover" variant="navLink">Sign In</Link>
                    </Box>
                    <Box sx={{ paddingLeft:"2rem" }}>
                        <Button variant="contained" href={"https://app.relayhawk.com/signup"}>
                            Sign Up
                        </Button>
                    </Box>
                </Box>
            </Box>
        </Box>
    )
}


export default function NavBar(){
    const matches = useMediaQuery('(min-width:600px)');
    if (matches) {
        return <FullNavBar></FullNavBar>
    }
    else {
        return <Box sx={{display: "flex", alignItems: "row", width: '100%'}}>
            <Box sx={{width: "15rem", display: "flex", alignItems: "center"}}>
                <LogoBlue></LogoBlue>
            </Box>
            <Box sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                width: "100%"
            }}>
                <MenuIcon></MenuIcon>
            </Box>

        </Box>
    }
}