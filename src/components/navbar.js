import Box from '@mui/material/Box';
import {Button} from "@mui/material";
import {Link} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"
import useMediaQuery from '@mui/material/useMediaQuery';
import MenuIcon from '@mui/icons-material/Menu';


function FullNavBar(){
    return (
        <div className="w-full sticky top-0 bg-white z-50">
            <div className="pt-2 mx-auto max-w-screen-md h-64px flex items-center">
                <div className="w-[220px]">
                    <a href="/"><LogoBlue /></a>
                </div>
                <div className="flex items-center justify-end w-full">
                    <div className="flex items-center text-base ">
                        <a href="/" className="hover:underline mr-4 text-rh-blue-500">Home</a>
                        <a href="/blog" className="hover:underline mr-4 text-rh-blue-500">Blog</a>
                        <a href="/pricing" className="hover:underline mr-4 text-rh-blue-500">Pricing</a>
                        <a href="https://app.relayhawk.com/login" className="hover:underline text-rh-blue-500">Sign In</a>
                    </div>
                    <div className="pl-8">
                        <Button variant="contained" href={"https://app.relayhawk.com/signup"}>
                            Sign Up
                        </Button>
                    </div>
                </div>
            </div>
        </div>
        // <Box sx={{
        //
        //     width: '100%',
        //     position: 'sticky',
        //     top: '0',
        //     backgroundColor: '#ffffff',
        //     height: '70px',
        //     zIndex: 100,
        // }}>
        //     <Box sx={{
        //         paddingTop: "10px",
        //         marginLeft: 'auto',
        //         marginRight: 'auto',
        //         maxWidth: '800px',
        //         // width: '80rem',
        //         display: "flex",
        //         alignItems: "center",
        //     }}>
        //         {/* width wasn't working on LogoBlue, so I added a box */}
        //         <Box sx={{ width: "15rem" }}>
        //             <Link href="/"><LogoBlue></LogoBlue></Link>
        //         </Box>
        //         <Box sx={{
        //             display: "flex",
        //             alignItems: "center",
        //             justifyContent: "flex-end",
        //             width: "100%"
        //         }}>
        //             <Box sx={{ alignItems: "center", fontSize: '16px' }}>
        //                 <Link href={"/"} underline="hover" variant="navLink">Home</Link>
        //                 <Link href={"/blog"} underline="hover" variant="navLink">Blog</Link>
        //                 <Link href={"/pricing"} underline="hover" variant="navLink">Pricing</Link>
        //                 <Link href={"https://app.relayhawk.com/login"} underline="hover" variant="navLink">Sign In</Link>
        //             </Box>
        //             <Box sx={{ paddingLeft:"2rem" }}>
        //                 <Button variant="contained" href={"https://app.relayhawk.com/signup"}>
        //                     Sign Up
        //                 </Button>
        //             </Box>
        //         </Box>
        //     </Box>
        // </Box>
    )
}


export default function NavBar(){
    const matches = useMediaQuery('(min-width:600px)');
    if (matches) {
        return <FullNavBar></FullNavBar>
    }
    else {
        return (
            <FullNavBar></FullNavBar>
            // I tried the below code, but for some reason the logo was not appearing when loading on iOS Chrome or Safari

            // <Box sx={{display: "flex", alignItems: "row"}}>
            //     <Box sx={{width: "15rem", display: "flex", alignItems: "center"}}>
            //         hello
            //         <LogoBlue></LogoBlue>
            //     </Box>
            // {/*<Box sx={{*/}
            // {/*    display: "flex",*/}
            // {/*    alignItems: "center",*/}
            // {/*    justifyContent: "flex-end",*/}
            // {/*    width: "100%"*/}
            // {/*}}>*/}
            // {/*    <MenuIcon sx={{ width: 45, height: 45, color: '#0c5394',  }}></MenuIcon>*/}
            // {/*</Box>*/}
            // </Box>
        )}
}


