import React from "react"
import Box from "@mui/material/Box";
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import {Link, TextField} from "@mui/material";
import LogoWhite from "@/components/logo-horizontal-white.svg";

function NavBar({help}){
    return (
        <Box className="flex w-[100%] h-[80px] bg-rh-blue-500">
            <Box className="flex flex-row justify-start items-start w-[100%] box-border">
                <Box className="w-[200px] relative left-[32px] top-[calc(50%-32px/2)] grow">
                    <LogoWhite className="h-[32px]"  />
                </Box>
                {help ? (
                    <Box className="w-[40px] relative right-[32px] h-[32px] top-[calc(50%-32px/2)]">
                        <HelpOutlineIcon className="text-[32px] text-white" />
                    </Box>
                ) : null}
            </Box>

        </Box>

    )
}

export default function LandingPage() {
    return (
        <div className=" relative flex flex-col justify-start items-start h-[988.47px] box-border  bg-[rgba(255,255,255,1)]">
            <NavBar />

            <div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] p-6 box-border">
                <p className="  border-[#2b333bff] text-4xl  leading-[122%]  font-objektiv mk1  font-[800] text-rh-neutral-900">
                    Discover the Most Impactful Improvement to Better Secure Your Business
                </p>
            </div>
            <div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-rh-neutral-900">
            {/*<div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-[rgba(35,31,32,1)]">*/}
                <div className=" flex flex-col justify-start items-start gap-4 w-[100%] h-[100%] p-6 box-border">
                    <p className="  border-[#ffffffff] text-lg  leading-[122%]  font-objektiv mk1  font-[500] text-white">
                        Get a personalized cybersecurity recommendation in under 5 minutes
                    </p>
                    <p className="  border-[#ffffffff] text-base  leading-[150%]  font-objektiv mk1  font-[400] text-white">
                        Please use your work email address because we will use it to inform
                        our security recommendations
                    </p>
                    {/*<Box*/}
                    {/*    component="form"*/}
                    {/*    sx={{*/}
                    {/*        '& > :not(style)': { m: 1, width: '25ch' },*/}
                    {/*    }}*/}
                    {/*    noValidate*/}
                    {/*    autoComplete="off"*/}
                    {/*>*/}
                    <Box className=" flex flex-col justify-start items-start gap-2 w-[100%] box-border" component="form">
                        <TextField id="email" label="Email" variant="outlined"
                                   InputLabelProps={{
                                       style: {
                                           color: '#ffffff',
                                           borderColor: '#ffffff'
                                       }
                                   }}
                                   InputProps={{
                                       style: {
                                           color: "#ffffff",
                                           borderColor: '#ffffff',

                                       },
                                       // endAdornment: (
                                       //     <InputAdornment position="end">
                                       //         <Button color="white" variant="contained" >Sign Up</Button>
                                       //     </InputAdornment>
                                       // )

                                   }}
                        />
                        <div className=" flex flex-row justify-center items-center gap-2 w-[100%] h-12 p-2 rounded box-border  bg-[rgba(72,215,103,1)]">
                            <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                                Get Started
                            </p>
                        </div>
                    </Box>
                </div>
            </div>
            <div className=" flex flex-col justify-start items-start gap-6 w-[100%] p-6 box-border">
                <p className="  border-[#393f49ff] text-2xl  leading-[125%]  font-objektiv mk1  font-[500]">
                    Relay Hawk can  help you...
                </p>
                <div className=" flex flex-col justify-center items-start gap-4 w-[undefinedundefined] box-border">
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A296?alt=media&token=b483c637-46b9-4ca7-b321-1ebd535533ea"
                            alt="Not Found"
                            className=" w-12 h-[100%]"
                        />
                        <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                            Protect your company from ransomware
                        </p>
                    </div>
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A301?alt=media&token=95cac9c1-62c9-4146-b712-b10f5f09da62"
                            alt="Not Found"
                            className=" w-12 h-[40.11px]"
                        />
                        <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                            Secure your IT infrastructure
                        </p>
                    </div>
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A310?alt=media&token=1b2ad903-0099-4de5-b332-a24357c16b37"
                            alt="Not Found"
                            className=" w-12 h-12"
                        />
                        <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                            Stay compliant with industry requirements
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
