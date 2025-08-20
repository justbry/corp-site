import {Button} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"
import useMediaQuery from '@mui/material/useMediaQuery';
import { DEFAULT_MEETING_LINK } from '@/constants/meetingLinks';
import { Fragment, useState } from 'react'
import { Popover, Transition } from '@headlessui/react'
import {
    MagnifyingGlassIcon,
    ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, PhoneIcon, InformationCircleIcon } from '@heroicons/react/20/solid'
import MobileMenuButton from "@/components/MobileMenuButton";
import MobileNavMenu from "@/components/MobileNavMenu";

const products = [
    { name: 'Attack Surface Management', description: 'Identify systems exposed to the Internet before the hackers do.', href: '/products/attack-surface-management', icon: MagnifyingGlassIcon },
    // { name: 'Continuous Vulnerability Assessments', description: 'Determine which systems are vulnerable before hackers exploit them.', href: '/products/continuous-vulnerability-assessments', icon: ExclamationTriangleIcon },
    { name: 'Penetration Testing', description: 'Determine which systems are vulnerable before hackers exploit them.', href: '/products/penetration-testing', icon: ExclamationTriangleIcon },
    // { name: 'Website Monitoring', description: 'Monitor when websites go offline, SSL certificates will expire, and determine if your SSL configurations are insecure.', href: '/products/website-monitoring', icon: GlobeAltIcon },
]
const callsToAction = [
    { name: 'Schedule a call', href: DEFAULT_MEETING_LINK, icon: PhoneIcon },
    { name: 'Request information', href: '/secure-your-business', icon: InformationCircleIcon },
]

function classNames(...classes) {
    return classes.filter(Boolean).join(' ')
}

function LargeNavBar(){
    return (
        <div className="hidden lg:flex lg:items-center lg:justify-end lg:w-full">
            <Popover.Group className="flex items-center text-base ">
                {/* <Popover className="relative">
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
                </Popover> */}
                {/*<a href="/" className="hover:underline mr-4 text-rh-blue-500">Home</a>*/}
                <a href="/blog" className="hover:underline mr-4 text-rh-blue-500">Blog</a>
                <a href="https://app.relayhawk.com/login" className="hover:underline text-rh-blue-500">Sign In</a>
            </Popover.Group>
            {/* <div className="pl-8">
                <Button variant="contained" href={"https://app.relayhawk.com/signup"}>
                    Sign Up
                </Button>
            </div> */}
        </div>
    )
}


function LogoLink() {
    return (
        <div className="flex lg:flex-1">
            <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Relay Hawk</span>
                <LogoBlue className="h-8 w-auto"/>
            </a>
        </div>
    )
}

export default function NavBar({isLandingPage = false}) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    return (
        <div className="w-full sticky top-0 bg-white z-50 px-16px py-8px">
            <div className="large:pt-2 mx-auto max-w-7xl h-64px flex items-center justify-between">
                <LogoLink />

                {/* if this nav is for a landing page, we won't display the nav section*/}
                {!isLandingPage && (
                    <>
                        <div className="flex lg:hidden">
                            <MobileMenuButton onClick={() => setMobileMenuOpen(true)} />
                        </div>
                        <LargeNavBar />
                        <MobileNavMenu
                            isOpen={mobileMenuOpen}
                            onClose={() => setMobileMenuOpen(false)}
                            products={products}
                            callsToAction={callsToAction}
                        />
                    </>
                    )}
            </div>
        </div>
    )
}
