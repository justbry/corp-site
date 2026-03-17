import {Button} from "@mui/material";
import LogoBlue from "../components/logo-horizontal-blue.svg"
import LogoWhite from "../components/logo-horizontal-white.svg"
import useMediaQuery from '@mui/material/useMediaQuery';
import { DEFAULT_MEETING_LINK } from '@/constants/meetingLinks';
import { Fragment, useState, useEffect } from 'react'
import { Popover, Transition } from '@headlessui/react'
import {
    MagnifyingGlassIcon,
    ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon, PhoneIcon, InformationCircleIcon } from '@heroicons/react/20/solid'
import MobileMenuButton from "@/components/MobileMenuButton";
import MobileNavMenu from "@/components/MobileNavMenu";
import dynamic from 'next/dynamic';
const ThemeToggle = dynamic(() => import('@/components/ThemeToggle'), { ssr: false });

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
    const docsBase = process.env.NEXT_PUBLIC_DOCS_URL ?? 'https://docs.relayhawk.com';
    const [docsHref, setDocsHref] = useState(docsBase);
    useEffect(() => {
        const update = () => {
            const theme = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
            setDocsHref(docsBase + '?theme=' + theme);
        };
        update();
        const observer = new MutationObserver(update);
        observer.observe(document.documentElement, { attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);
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
                <button
                    onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }))}
                    className="mr-4 text-rh-blue-500 hover:text-rh-blue-700 transition-colors"
                    aria-label="Open search"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
                    </svg>
                </button>
                <a href="/blog" className="hover:underline mr-4 text-rh-blue-500 dark:text-rh-blue-300">Blog</a>
                <a href={docsHref} className="hover:underline mr-4 text-rh-blue-500 dark:text-rh-blue-300">Docs</a>
                <a href="https://ai.relayhawk.com/login" className="hover:underline text-rh-blue-500 dark:text-rh-blue-300">Sign In</a>
            </Popover.Group>
            {/* <div className="pl-8">
                <Button variant="contained" href={"https://ai.relayhawk.com/signup"}>
                    Sign Up
                </Button>
            </div> */}
        </div>
    )
}


function LogoLink() {
    const [isDark, setIsDark] = useState(false);
    useEffect(() => {
        const update = () => setIsDark(document.documentElement.classList.contains('dark'));
        update();
        const observer = new MutationObserver(update);
        observer.observe(document.documentElement, { attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);
    return (
        <div className="flex lg:flex-1">
            <a href="/" className="-m-1.5 p-1.5">
                <span className="sr-only">Relay Hawk</span>
                {isDark ? <LogoWhite className="h-8 w-auto"/> : <LogoBlue className="h-8 w-auto"/>}
            </a>
        </div>
    )
}

export default function NavBar({isLandingPage = false}) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    return (
        <div className="w-full sticky top-0 bg-white dark:bg-dark-2 z-50 px-16px py-8px">
            <div className="large:pt-2 mx-auto max-w-7xl h-64px flex items-center justify-between">
                <LogoLink />
                <ThemeToggle />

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
