import {Button} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"
import useMediaQuery from '@mui/material/useMediaQuery';
import { Fragment} from 'react'
import { Dialog, Disclosure, Popover, Transition } from '@headlessui/react'
import {
    MagnifyingGlassIcon,
    ExclamationTriangleIcon,
    GlobeAltIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, PhoneIcon, InformationCircleIcon } from '@heroicons/react/20/solid'

const products = [
    { name: 'Attack Surface Management', description: 'Identify systems exposed to the Internet before the hackers do.', href: '/products/attack-surface-management', icon: MagnifyingGlassIcon },
    { name: 'Continuous Vulnerability Assessments', description: 'Determine which systems are vulnerable before hackers exploit them.', href: '/products/continuous-vulnerability-assessments', icon: ExclamationTriangleIcon },
    { name: 'Website Monitoring', description: 'Monitor when websites go offline, SSL certificates will expire, and determine if your SSL configurations are insecure.', href: '/products/website-monitoring', icon: GlobeAltIcon },
]
const callsToAction = [
    { name: 'Schedule a call', href: 'https://meetings.hubspot.com/justin-massey/relay-hawk-intro', icon: PhoneIcon },
    { name: 'Request information', href: '/secure-your-business', icon: InformationCircleIcon },
]

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

function FullNavBar(){
    return (
        <div className="w-full sticky top-0 bg-white z-50">
            <div className="pt-2 mx-auto max-w-screen-md h-64px flex items-center">
                <div className="w-[220px]">
                    <a href="/"><LogoBlue /></a>
                </div>
                <div className="flex items-center justify-end w-full">
                    <Popover.Group className="flex items-center text-base ">
                        <Popover className="relative">
                            <Popover.Button className="flex items-center gap-x-1  text-rh-blue-500 mr-4">
                                Product
                                <ChevronDownIcon className="h-5 w-5 flex-none text-rh-blue-500" aria-hidden="true" />
                            </Popover.Button>

                            <Transition
                                as={Fragment}
                                enter="transition ease-out duration-200"
                                enterFrom="opacity-0 translate-y-1"
                                enterTo="opacity-100 translate-y-0"
                                leave="transition ease-in duration-150"
                                leaveFrom="opacity-100 translate-y-0"
                                leaveTo="opacity-0 translate-y-1"
                            >
                                <Popover.Panel className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5">
                                    <div className="p-4">
                                        {products.map((item) => (
                                            <div
                                                key={item.name}
                                                className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm leading-6 hover:bg-gray-50"
                                            >
                                                <div className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                                                    <item.icon className="h-6 w-6 text-gray-600 group-hover:text-rh-blue-500" aria-hidden="true" />
                                                </div>
                                                <div className="flex-auto">
                                                    <a href={item.href} className="block font-semibold text-gray-900">
                                                        {item.name}
                                                        <span className="absolute inset-0" />
                                                    </a>
                                                    <p className="mt-1 text-gray-600">{item.description}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                                        {callsToAction.map((item) => (
                                            <a
                                                key={item.name}
                                                href={item.href}
                                                className="flex items-center justify-center gap-x-2.5 p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-100"
                                            >
                                                <item.icon className="h-5 w-5 flex-none text-gray-400" aria-hidden="true" />
                                                {item.name}
                                            </a>
                                        ))}
                                    </div>
                                </Popover.Panel>
                            </Transition>
                        </Popover>
                        {/*<a href="/" className="hover:underline mr-4 text-rh-blue-500">Home</a>*/}
                        <a href="/blog" className="hover:underline mr-4 text-rh-blue-500">Blog</a>
                        <a href="/pricing" className="hover:underline mr-4 text-rh-blue-500">Pricing</a>
                        <a href="https://app.relayhawk.com/login" className="hover:underline text-rh-blue-500">Sign In</a>
                    </Popover.Group>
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
