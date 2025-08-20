import {Fragment} from "react";
import Box from "@mui/material/Box";
import {Button, Typography} from "@mui/material";
import Link from "next/link";
import * as React from "react";
import CheckIcon from "@mui/icons-material/Check";
import Image from "next/image";
import { Formik, Field, Form, ErrorMessage } from "formik";
import {sendGTMEvent} from '@next/third-parties/google';
import {useRouter} from "next/router";
import { getFormspreeEndpoint } from '@/constants/formspreeConfig';

const postSubmission = (<Fragment>Thank you your signing up for the webinar. You will receive a confirmation email with the webinar information. Would you like to sign up for all future cybersecurity webinars for answering services hosted by Relay Hawk?</Fragment>)
//
// import React, { useState } from "react";
//
// const Hero13 = () => {
//     return (
//         <>
//             <Navbar />
//
//             <div
//                 className="relative z-10 bg-cover bg-center bg-no-repeat pb-20 pt-[120px] md:pt-[150px]"
//                 style={{
//                     backgroundImage: `url('https://cdn.tailgrids.com/2.0/image/marketing/images/hero/hero-bg-13.jpg')`,
//                 }}
//             >
//                 <div className="absolute left-0 top-0 -z-10 h-full w-full bg-[#090E34]/[85%]"></div>
//                 <div className="container mx-auto">
//                     <div className="-mx-4 flex flex-wrap items-center">
//                         <div className="w-full px-4 lg:w-1/2">
//                             <div className="mb-16 max-w-[500px] lg:mb-0">
//                 <span className="mb-5 block text-base font-semibold text-white sm:text-lg md:text-xl">
//                   Digital Marketing
//                 </span>
//                                 <h1 className="mb-4 text-3xl font-bold !leading-[1.208] text-white sm:text-4xl lg:text-[42px] xl:text-5xl">
//                                     Grow your website traffic with TailGrids.
//                                 </h1>
//                                 <p className="mb-9 text-base text-white">
//                                     Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin
//                                     posuere arcu sit amet ligula feugiat eleifend.
//                                 </p>
//                                 <ul className="flex flex-wrap items-center gap-3">
//                                     <li>
//                                         <a
//                                             href="/#"
//                                             className="inline-flex items-center justify-center rounded-md bg-primary px-7 py-3 text-center text-base font-medium text-white hover:bg-blue-dark"
//                                         >
//                                             Discover More
//                                         </a>
//                                     </li>
//                                     <li>
//                                         <a
//                                             href="/#"
//                                             className="inline-flex items-center rounded-md bg-white/5 px-6 py-3 text-base font-medium text-white hover:bg-gray-2 hover:text-body-color"
//                                         >
//                                             Explore Services
//                                             <span className="ml-2">
//                         <svg
//                             width="20"
//                             height="20"
//                             viewBox="0 0 20 20"
//                             fill="none"
//                             xmlns="http://www.w3.org/2000/svg"
//                             className="fill-current"
//                         >
//                           <path
//                               d="M18 9.5L11.5312 2.9375C11.25 2.65625 10.8125 2.65625 10.5312 2.9375C10.25 3.21875 10.25 3.65625 10.5312 3.9375L15.7812 9.28125H2.5C2.125 9.28125 1.8125 9.59375 1.8125 9.96875C1.8125 10.3437 2.125 10.6875 2.5 10.6875H15.8437L10.5312 16.0938C10.25 16.375 10.25 16.8125 10.5312 17.0938C10.6562 17.2188 10.8437 17.2813 11.0312 17.2813C11.2187 17.2813 11.4062 17.2188 11.5312 17.0625L18 10.5C18.2812 10.2187 18.2812 9.78125 18 9.5Z"
//                               fill=""
//                           />
//                         </svg>
//                       </span>
//                                         </a>
//                                     </li>
//                                 </ul>
//                             </div>
//                         </div>
//                         <div className="w-full px-4 lg:w-1/2">
//                             <div className="mx-auto max-w-[460px] rounded-[10px] bg-white px-6 py-10 dark:bg-dark-2 sm:px-10">
//                                 <h2 className="mb-2.5 text-2xl font-bold !leading-[1.43] text-dark dark:text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
//                                     Sign up to TailGrids
//                                 </h2>
//                                 <p className="mb-8 text-base font-medium text-body-color dark:text-dark-6">
//                                     Lorem ipsum dolor sit amet, consectetur adipiscing elit.
//                                 </p>
//                                 <div className="mb-6 flex items-center space-x-4">
//                                     <button className="flex h-[50px] w-[50px] items-center justify-center rounded-md border border-stroke bg-transparent text-sm font-medium text-body-color shadow-btn-2 dark:border-dark-3 dark:text-dark-6 sm:w-auto sm:px-7">
//                     <span className="sm:pr-3">
//                       <svg
//                           width="18"
//                           height="18"
//                           viewBox="0 0 18 18"
//                           fill="none"
//                           xmlns="http://www.w3.org/2000/svg"
//                       >
//                         <g clipPath="url(#clip0_1416_409)">
//                           <path
//                               d="M18 9.19932C18.0109 8.58059 17.9457 7.96284 17.806 7.35938H9.18372V10.6993H14.2449C14.149 11.2849 13.9333 11.8455 13.6106 12.3473C13.288 12.8491 12.8651 13.2818 12.3674 13.6193L12.3497 13.7311L15.0761 15.8009L15.2649 15.8194C16.9995 14.2493 17.9997 11.9393 17.9997 9.19932"
//                               fill="#4285F4"
//                           />
//                           <path
//                               d="M9.18382 18.0003C11.6633 18.0003 13.745 17.2003 15.2655 15.8203L12.3675 13.6202C11.592 14.1503 10.5512 14.5203 9.18382 14.5203C8.02249 14.5137 6.89279 14.1488 5.955 13.4775C5.0172 12.8061 4.31894 11.8624 3.95927 10.7803L3.85164 10.7893L1.01679 12.9392L0.979736 13.0402C1.74323 14.5314 2.91494 15.7851 4.36385 16.661C5.81276 17.537 7.48174 18.0007 9.18417 18.0003"
//                               fill="#34A853"
//                           />
//                           <path
//                               d="M3.95921 10.7798C3.75834 10.2069 3.65469 9.60558 3.65239 8.99982C3.65609 8.39505 3.75591 7.79453 3.94828 7.21988L3.94316 7.10057L1.07355 4.91602L0.979681 4.95976C0.335608 6.21294 0.00012207 7.59658 0.00012207 8.99973C0.00012207 10.4029 0.335608 11.7865 0.979681 13.0397L3.95921 10.7798Z"
//                               fill="#FBBC05"
//                           />
//                           <path
//                               d="M9.1838 3.47965C10.4997 3.45963 11.7725 3.93991 12.7348 4.81971L15.3267 2.33965C13.6644 0.811346 11.463 -0.0272143 9.1838 -0.000350488C7.48139 -0.000747434 5.81242 0.462942 4.36352 1.33887C2.91461 2.2148 1.74289 3.46843 0.97937 4.95959L3.94902 7.21971C4.31223 6.13773 5.01281 5.19476 5.95199 4.52376C6.89117 3.85275 8.02156 3.48755 9.1838 3.47965Z"
//                               fill="#EB4335"
//                           />
//                         </g>
//                         <defs>
//                           <clipPath id="clip0_1416_409">
//                             <rect width="18" height="18" fill="white" />
//                           </clipPath>
//                         </defs>
//                       </svg>
//                     </span>
//                                         <span className="hidden sm:inline-flex">
//                       Sign up with Google
//                     </span>
//                                     </button>
//                                     <button className="flex h-[50px] w-[50px] items-center justify-center rounded-md bg-[#03A9F4]">
//                                         <svg
//                                             width="23"
//                                             height="18"
//                                             viewBox="0 0 23 18"
//                                             fill="none"
//                                             xmlns="http://www.w3.org/2000/svg"
//                                         >
//                                             <g clipPath="url(#clip0_1416_400)">
//                                                 <path
//                                                     d="M22.8462 2.13028C21.9868 2.49377 21.0779 2.73537 20.1474 2.84761C21.128 2.28345 21.8611 1.39009 22.2078 0.336823C21.2899 0.86471 20.2857 1.2365 19.2386 1.43611C18.5964 0.77076 17.7626 0.308154 16.8457 0.108441C15.9287 -0.0912717 14.971 -0.0188534 14.0971 0.31628C13.2232 0.651413 12.4734 1.23376 11.9454 1.9876C11.4173 2.74144 11.1353 3.63191 11.1361 4.54322C11.1325 4.89097 11.1689 5.23803 11.2447 5.57795C9.38141 5.48937 7.55838 5.02044 5.89479 4.20183C4.23121 3.38322 2.76452 2.23336 1.59061 0.82742C0.987918 1.82652 0.801149 3.011 1.06842 4.13909C1.3357 5.26719 2.03687 6.25384 3.02882 6.89768C2.28774 6.87826 1.56234 6.68639 0.913726 6.33825V6.38774C0.914945 7.43656 1.28875 8.45295 1.97222 9.26583C2.6557 10.0787 3.6071 10.6384 4.66629 10.8508C4.26559 10.9532 3.85262 11.0035 3.43824 11.0004C3.1407 11.0055 2.84345 10.9795 2.55166 10.9228C2.85437 11.8242 3.43776 12.6124 4.22154 13.179C5.00531 13.7456 5.95093 14.0627 6.92822 14.0866C5.27035 15.3438 3.22573 16.0259 1.12111 16.0238C0.74641 16.0262 0.371941 16.0053 0 15.9612C2.14164 17.2995 4.63724 18.0074 7.18501 17.9994C15.8036 17.9994 20.5158 11.0764 20.5158 5.07543C20.5158 4.87456 20.5086 4.68088 20.4986 4.48833C21.4225 3.84724 22.218 3.04815 22.8462 2.13028Z"
//                                                     fill="white"
//                                                 />
//                                             </g>
//                                             <defs>
//                                                 <clipPath id="clip0_1416_400">
//                                                     <rect width="22.8462" height="18" fill="white" />
//                                                 </clipPath>
//                                             </defs>
//                                         </svg>
//                                     </button>
//                                     <button className="flex h-[50px] w-[50px] items-center justify-center rounded-md bg-[#0080FF]">
//                                         <svg
//                                             width="10"
//                                             height="20"
//                                             viewBox="0 0 10 20"
//                                             fill="none"
//                                             xmlns="http://www.w3.org/2000/svg"
//                                         >
//                                             <g clipPath="url(#clip0_1416_404)">
//                                                 <path
//                                                     d="M6.4908 19.9982V10.8773H9.43911L9.88051 7.3228H6.4908V5.05333C6.4908 4.02423 6.76604 3.32284 8.18733 3.32284L10 3.32197V0.14284C9.68636 0.0996795 8.61042 0.00292969 7.35864 0.00292969C4.74517 0.00292969 2.95593 1.65936 2.95593 4.70148V7.3229H0V10.8774H2.95584V19.9983L6.4908 19.9982Z"
//                                                     fill="white"
//                                                 />
//                                             </g>
//                                             <defs>
//                                                 <clipPath id="clip0_1416_404">
//                                                     <rect width="10" height="20" fill="white" />
//                                                 </clipPath>
//                                             </defs>
//                                         </svg>
//                                     </button>
//                                 </div>
//                                 <div className="relative z-10 mb-8 flex items-center justify-center">
//                                     <span className="absolute left-0 top-1/2 -z-10 hidden h-px w-full -translate-y-1/2 bg-form-stroke sm:block"></span>
//                                     <p className="bg-white text-base font-medium text-body-color dark:bg-dark-2 dark:text-dark-6 sm:px-4">
//                                         Or create account with email
//                                     </p>
//                                 </div>
//                                 <form>
//                                     <div className="-mx-2 flex flex-wrap">
//                                         <div className="w-full px-2 sm:w-1/2">
//                                             <div className="mb-4">
//                                                 <InputBox
//                                                     labelTitle="Full Name"
//                                                     type="text"
//                                                     name="name"
//                                                     placeholder=""
//                                                 />
//                                             </div>
//                                         </div>
//                                         <div className="w-full px-2 sm:w-1/2">
//                                             <div className="mb-4">
//                                                 <InputBox
//                                                     labelTitle="Email address"
//                                                     type="email"
//                                                     name="email"
//                                                     placeholder=""
//                                                 />
//                                             </div>
//                                         </div>
//                                         <div className="w-full px-2">
//                                             <div className="mb-6">
//                                                 <InputBox
//                                                     labelTitle="Password"
//                                                     type="password"
//                                                     name="password"
//                                                     placeholder=""
//                                                 />
//                                             </div>
//                                         </div>
//                                         <div className="w-full px-2">
//                                             <button
//                                                 type="submit"
//                                                 className="flex w-full items-center justify-center rounded-md bg-primary px-3 py-3 text-sm font-medium text-white hover:bg-blue-dark"
//                                             >
//                                                 Create Account
//                                             </button>
//                                         </div>
//                                     </div>
//                                 </form>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// };

// export default Hero13;
//

const InputBox = ({ labelTitle, type, name, placeholder }) => {
    return (
        <>
            <label
                htmlFor={name}
                className="mb-2 block text-base font-medium text-white"
            >
                {labelTitle}
            </label>
            <Field
                type={type}
                name={name}
                placeholder={placeholder}
                className="w-full rounded-md border border-stroke bg-transparent px-5 py-2.5 text-base font-medium text-white outline-none focus:border-rh-blue-100 "
            />
            <ErrorMessage name={name} component="div" className="error-message text-rh-red-200" />
        </>
    );
};

//
// const Navbar = () => {
//     const [open, setOpen] = useState(false);
//
//     return (
//         <header className="absolute left-0 top-0 z-50 w-full">
//             <div className="container mx-auto">
//                 <div className="relative -mx-4 flex items-center justify-between">
//                     <div className="w-60 max-w-full px-4">
//                         <a href="/#" className="block w-full py-5">
//                             <img
//                                 src="https://cdn.tailgrids.com/2.0/image/assets/images/logo/logo-white.svg"
//                                 alt="logo"
//                                 className="w-full"
//                             />
//                         </a>
//                     </div>
//                     <div className="flex w-full items-center justify-between px-4">
//                         <div>
//                             <button
//                                 onClick={() => setOpen(!open)}
//                                 className={` ${
//                                     open && "navbarTogglerActive"
//                                 } absolute right-4 top-1/2 block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary focus:ring-2 lg:hidden`}
//                             >
//                                 <span className="relative my-[6px] block h-[2px] w-[30px] bg-white"></span>
//                                 <span className="relative my-[6px] block h-[2px] w-[30px] bg-white"></span>
//                                 <span className="relative my-[6px] block h-[2px] w-[30px] bg-white"></span>
//                             </button>
//                             <nav
//                                 className={`absolute right-4 top-full w-full max-w-[250px] rounded-lg bg-white px-6 py-5 shadow dark:bg-dark-2 lg:static lg:block lg:w-full lg:max-w-full lg:bg-transparent lg:shadow-none lg:dark:bg-transparent ${
//                                     !open && "hidden"
//                                 } `}
//                             >
//                                 <ul className="block lg:flex">
//                                     <ListItem NavLink="/#">About Us</ListItem>
//                                     <ListItem NavLink="/#">Services</ListItem>
//                                     <ListItem NavLink="/#">Blog</ListItem>
//                                     <ListItem NavLink="/#">Contact</ListItem>
//                                 </ul>
//                             </nav>
//                         </div>
//                         <div className="hidden justify-end pr-16 sm:flex lg:pr-0">
//                             <a
//                                 href="/#"
//                                 className="rounded-md bg-white px-7 py-3 text-base font-medium text-primary shadow-1 hover:bg-gray-2 hover:text-body-color dark:shadow-none"
//                             >
//                                 Get Started
//                             </a>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </header>
//     );
// };
//
// const ListItem = ({ children, NavLink }) => {
//     return (
//         <li>
//             <a
//                 href={NavLink}
//                 className="flex py-2 text-base font-medium text-dark hover:text-primary dark:text-white lg:ml-10 lg:inline-flex lg:text-white"
//             >
//                 {children}
//             </a>
//         </li>
//     );
// };


function RansomwareWorkshopTwo() {
    return (
        <div className="flex flex-col w-full bg-rh-blue-900 items-center">
            <div className=" flex flex-col py-64px px-16px gap-64px max-w-[1200px]">
                <div className="items-center flex flex-col gap-32px w-full">
                    <div className="flex flex-col gap-16px w-full">
                        <h1 className="text-3xl font-bold text-white sm:text-4xl xl:text-3xl">Where will the ransomware attack start?</h1>
                        <h2 className="text-3xl text-base text-white">We will provide recommendations to secure the most likely sources of initial compromise.</h2>
                    </div>
                    <Image src="/images/amtelco_diagram.png" alt="Ambs Call Center" layout="responsive" height={0} width={0}/>
                {/*<h2 className="mb-4 text-3xl font-semibold leading-snug text-white md:text-[40px]">*/}
                {/*    <span className="pr-0.5">Ransomware webinar</span>*/}
                {/*</h2>*/}
                {/*<p className="mb-8 text-base leading-relaxed text-white md:pr-10">*/}
                {/*    How will your company respond to a ransomware attack? On April 3 at 2 PM ET, you can walk through a realistic ransomware scenario designed to mimic the setup of an Amtelco IT environment. Afterward, you will know how your business can better detect and respond to a ransomware attack.*/}
                {/*</p>*/}
                {/*/!*<a*!/*/}
                {/*/!*    href="https://savvycal.com/justinmassey/chat-with-justin"*!/*/}
                {/*/!*    className="inline-block rounded-md border border-transparent bg-white px-7 py-3 text-base font-medium text-rh-blue-900 transition hover:bg-rh-blue-100"*!/*/}
                {/*/!*>*!/*/}
                {/*/!*    Schedule a call*!/*/}
                {/*/!*</a>*!/*/}
                {/*    <EmailFormSubmission theme="dark" align="left" submittedText={postSubmission} formName="WebinarRansomwareNAEO">*/}
                {/*        Register*/}
                {/*    </EmailFormSubmission>*/}
                </div>
            </div>

        </div>
    )
}

function RansomwareWorkshop() {
    return (
        <section className="bg-white py-20 dark:bg-dark lg:py-[120px]">
            <div className="container w-full">
                <div className="relative overflow-hidden">
                    <div className="flex flex-wrap items-stretch">
                        <div className="w-full lg:w-6/12">
                            <div className="relative bg-rh-blue-900 px-6 py-[65px] dark:bg-dark-2 sm:px-10 md:px-14 lg:pl-[70px] lg:pr-0">
                                <h2 className="mb-4 text-3xl font-semibold leading-snug text-white md:text-[40px]">
                                    <span className="pr-0.5">Ransomware Workshop</span>
                                </h2>
                                <p className="mb-8 text-base leading-relaxed text-white md:pr-10">
                                    How will your company respond to a ransomware attack? OEO attendees who schedule a meeting before March 22nd will receive a free ransomware workshop if you sign up for our TAS Security Starter Package.
                                </p>
                                <a
                                    href="javascript:void(0)"
                                    className="inline-block rounded-md border border-transparent bg-rh-blue-500 px-7 py-3 text-base font-medium text-white transition hover:bg-opacity-90"
                                >
                                    Explore
                                </a>

                                <div>
                  <span className="absolute bottom-0 left-0">
                    <svg
                        width="33"
                        height="33"
                        viewBox="0 0 33 33"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                          cx="6.288"
                          cy="25.9913"
                          r="1.39737"
                          transform="rotate(-90 6.288 25.9913)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 18.5849 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 30.7216 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="13.6944"
                          r="1.39737"
                          transform="rotate(-90 6.288 13.6944)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 18.5849 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 30.7216 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="1.3973"
                          r="1.39737"
                          transform="rotate(-90 6.288 1.3973)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 18.5849 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 30.7216 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                    </svg>
                  </span>
                                    <span className="absolute right-0 top-0 z-10 lg:right-[-100px]">
                    <svg
                        width="33"
                        height="33"
                        viewBox="0 0 33 33"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                          cx="6.288"
                          cy="25.9913"
                          r="1.39737"
                          transform="rotate(-90 6.288 25.9913)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 18.5849 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="25.9911"
                          r="1.39737"
                          transform="rotate(-90 30.7216 25.9911)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="13.6944"
                          r="1.39737"
                          transform="rotate(-90 6.288 13.6944)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 18.5849 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="13.6942"
                          r="1.39737"
                          transform="rotate(-90 30.7216 13.6942)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="6.288"
                          cy="1.3973"
                          r="1.39737"
                          transform="rotate(-90 6.288 1.3973)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="18.5849"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 18.5849 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                      <circle
                          cx="30.7216"
                          cy="1.39755"
                          r="1.39737"
                          transform="rotate(-90 30.7216 1.39755)"
                          fill="white"
                          fill-opacity="0.44"
                      />
                    </svg>
                  </span>
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-6/12">
                            <div className="relative hidden h-full w-full overflow-hidden lg:block">
                                <div className="absolute -left-20 top-[-10%] h-[200%] w-[120px] rotate-12 bg-dark dark:bg-dark-2"></div>

                                <img
                                    src="https://cdn.tailgrids.com/2.0/image/marketing/images/cta/image-02.jpg"
                                    alt="image"
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    function onSubmit() {
        setSubmitted(true)
    }
    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://savvycal.com/justinmassey/chat-with-justin">here</a>.
            </div>
        )
    } else {
        return (
            <Box className=" flex flex-row justify-center items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
                <div className="relative w-[300px]">
                    <label htmlFor="email"
                           className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
                        E-mail
                    </label>
                    <input type="text" name="email" id="email"
                           className="block w-full rounded-md border-0 py-12px text-rh-neutral-900 h-48px
                           sm:text-sm
                           sm:leading-6 bg-white
                           shadow-sm
                           ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400
                           placeholder:text-rh-neutral-400"
                           placeholder="your.name@answeringservice.com"
                           {...register("email", {
                                   required: true,
                                   pattern: {
                                       value: /\S+@\S+\.\S+/,
                                       message: "This does not look like a valid email address."
                                   }
                               }
                           )}
                    />
                    {errors.email &&
                        <div className=" text-rh-red-200">
                            {errors.email.message}
                        </div>
                    }
                </div>
                <button type="submit"
                        className="rounded-md bg-rh-blue-500 px-16px py-12px
                        text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600
                        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                        focus-visible:outline-rh-blue-500
                        h-48px
                        ">
                    Let's Talk
                </button>
            </Box>
        )
    }
}

function ValueProp(props){
    return (
        <Box>
            <Typography sx={{ fontSize: 24, fontWeight: 400 }}>{props.name}</Typography>
            <Typography sx={{ fontSize: 18, fontWeight: 400, color: '#F2F5F7' }}>{props.description}</Typography>
        </Box>
    )
}

function CheckItem({children}){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: '12px', color: '#2B333B'  }}>
            <CheckIcon color={"primary"}></CheckIcon>
            <Typography sx={{ fontSize: 18, fontWeight: 400, color: '#161A1D'  }}>{children}</Typography>
        </Box>
    )
}

function SectionSocialProof(){
    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  backgroundColor: '#ffffff'  }}>
            <div className="flex flex-col max-w-[800px] py-64px">
                <div className=" flex flex-col gap-48px max-w-800">
                    <h2 className="text-3xl font-bold text-rh-blue-900 sm:text-4xl xl:text-3xl text-center">Answering services that trust Relay Hawk</h2>
                    <Box sx={{ display: 'flex', flexDirection: 'row', gap: '64px', alignItems: 'center', justifyContent: 'center', width: '100%', flexWrap: 'wrap' }}>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://callcenterusa.com/">
                                <Image src="/images/customers/callcenterusa.png" alt="Call Center USA" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://alwaysanswer.com/">
                                <Image src="/images/customers/alwaysanswer.webp" alt="Always Answer" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.directlineinc.com/">
                                <Image src="/images/customers/direct_line.png" alt="Direct Line Tele Response" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.ambscallcenter.com/">
                                <Image src="/images/customers/ambs.svg" alt="Ambs Call Center" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://www.advantagetelemessaging.com">
                                <Image src="/images/customers/atm.png" alt="Advantage TeleMessaging" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                        <Box sx={{width: '200px'}}>
                            <Link href="https://asuperiorcontactcenter.com/">
                                <Image src="/images/customers/ascc.webp" alt="ASuperior Contact Center" layout="responsive" height={0} width={0}/>
                            </Link>
                        </Box>
                    </Box>
                </div>
                {/*<LetsTalk />*/}
            </div>
        </Box>
    )
}

function SectionProtect(){
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col flex-start py-48px px-24px max-w-[800px] gap-24px">
                <h2 className="text-3xl font-bold text-rh-blue-900 sm:text-4xl xl:text-3xl">Protect your answering service</h2>
                <p className="text-xl text-rh-neurtal-800">Relay Hawk provides a wide variety of security solutions to protect your answering service including risk assessments, vulnerability scanning, and penetration testing. Relay Hawk combines all of this into a single tool that will:</p>
                <div className="flex flex-col gap-32px">
                    <CheckItem>Identify and prioritize security issues</CheckItem>
                    <CheckItem>Automate the security checks</CheckItem>
                    <CheckItem>Monitor your systems for security issues on an ongoing basis</CheckItem>
                </div>
            </div>
        </div>
    )
}

const eventRegistrationValidationSchema = z.object({
    firstName: z.string().nonempty('First Name is required'),
    lastName: z.string().nonempty('Last Name is required'),
    email: z.string().email('Invalid email').nonempty('Email is required'),
    // Add validation rules for other fields as needed
});

export default function Event({eventName, year}) {
    // const postSubmission = (<Fragment>
    //     Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://savvycal.com/justinmassey/chat-with-justin">here</a>.*/}
    // </Fragment>);
    const router = useRouter();

    const onSubmit = async (values, { setSubmitting }) => {
        try {
            // Send GTM Event
            sendGTMEvent({ event: 'generate_lead' });

            // Get Formspree endpoint
            const formspreeEndpoint = getFormspreeEndpoint();

            if (!formspreeEndpoint) {
                console.error('No Formspree endpoint found for form: WebinarRansomwareNAEO');
                return;
            }

            // Submit form to Formspree
            const response = await fetch(formspreeEndpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...values,
                    formId: 'WebinarRansomwareNAEO',
                    timestamp: new Date().toISOString(),
                    source: window.location.href
                })
            });

            if (!response.ok) {
                throw new Error(`Formspree submission failed: ${response.status}`);
            }

            // Give Formspree a moment to process, then redirect
            setTimeout(async () => {
                await router.push('/events/naeo-2024-thank-you');
            }, 1000);

        } catch (error) {
            console.error('Error submitting form:', error);
        } finally {
            setSubmitting(false);
        }
    };
    return (
        <div className="flex flex-col w-full">
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
                {/* todo: make hero take up more space and have breakpoints */}
                <div className=" flex flex-col items-center pt-32px pb-64px lg:py-128px px-16px gap-64px">
                    <div className=" flex flex-row items-center flex-wrap w-full ">
                        <div className=" flex flex-col w-full max-w-[460px] lg:max-w-[600px] lg:w-1/2 mx-auto">
                            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                              Webinar
                            </span>
                            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                                How will your TAS respond to a ransomware attack?
                            </h1>
                            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
                              April 3rd, 2:00pm - 3:00pm ET
                            </span>
                            <h2 className="mb-16px text-base text-rh-blue-900">
                                Learn how a TAS running Amtelco should respond to ransomware attacks with our upcoming webinar. We'll cover practical steps to prepare before an attack happens, how to spot an attack as it starts, and what to do if your answering service is targeted.
                            </h2>
                            <span className="mb-32px block text-base text-rh-blue-900">
                              Can't attend the webinar? Register and we will send you the recording.
                            </span>
                        </div>
                        <div className="w-full px-4 lg:w-1/2 lg:p-6px">
                            <div className="mx-auto max-w-[460px] rounded-[10px] bg-rh-blue-900 px-6 py-10 dark:bg-dark-2 sm:px-10">
                                <h2 className="mb-8 text-2xl font-bold !leading-[1.43] text-white sm:text-3xl lg:text-2xl xl:text-[28px]">
                                    Register now
                                </h2>
                                {/*<p className="mb-8 text-base font-medium text-white">*/}
                                {/*    🗓️ April 3, at 2 PM Eastern Time*/}
                                {/*</p>*/}
                                <Formik
                                    initialValues={{ firstName: "", lastName: "", email: "" }}
                                    validate={(values) => {
                                        const errors = {};
                                        if (!values.firstName) errors.firstName = 'First Name is required';
                                        if (!values.lastName) errors.lastName = 'Last Name is required';
                                        if (!values.email) {
                                            errors.email = 'Email is required';
                                        } else if (!/\S+@\S+\.\S+/.test(values.email)) {
                                            errors.email = 'Invalid email address';
                                        }
                                        return errors;
                                    }}
                                    onSubmit={onSubmit}
                                >
                                    {({ isSubmitting }) => (
                                <Form className="WebinarRansomwareNAEO" >
                                    <div className="-mx-2 flex flex-wrap">
                                        <div className="w-full px-2">
                                            <div className="mb-4">
                                                <InputBox
                                                    labelTitle="First name"
                                                    type="text"
                                                    name="firstName"
                                                    placeholder=""
                                                />
                                            </div>
                                        </div>
                                        <div className="w-full px-2">
                                            <div className="mb-4">
                                                <InputBox
                                                    labelTitle="Last name"
                                                    type="text"
                                                    name="lastName"
                                                    placeholder=""
                                                />
                                            </div>
                                        </div>
                                        <div className="w-full px-2">
                                            <div className="mb-4">
                                                <InputBox
                                                    labelTitle="Email address"
                                                    type="email"
                                                    name="email"
                                                    placeholder=""
                                                />
                                            </div>
                                        </div>
                                        <div className="w-full px-2 flex flex-col gap-16px">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className="flex w-full items-center justify-center rounded-md bg-white px-3 py-3 text-sm font-medium text-rh-blue-900 hover:bg-rh-blue-100 disabled:opacity-50"
                                            >
                                                {isSubmitting ? 'Registering...' : 'Register'}
                                            </button>
                                            <div className="text-sm text-white text-center">
                                            By registering, you agree to Relay Hawk's <a className="underline" href="/legal/privacy-policy">Privacy Policy</a>.
                                            </div>
                                        </div>
                                    </div>
                                </Form>
                                        )}
                                </Formik>
                            </div>
                        </div>
                    </div>
                </div>
            </Box>
            <RansomwareWorkshopTwo />
            {/*  value props */}
            {/*<RansomwareWorkshop />*/}
            {/*<Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', background: 'url(/images/operator-1.webp)', boxShadow: 'inset 0 0 0 1000px rgba(12,83,148,.95)', backgroundSize: 'cover' }}>*/}
            {/*    <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',*/}
            {/*        maxWidth: '800px', gap: '48px', color: '#ffffff', paddingRight: '24px',  paddingLeft: '24px' }}>*/}
            {/*        /!*<Typography sx={{ fontSize: 20, fontWeight: 400, color: '#F2F5F7' }}>Exclusive offer for OEO attendees.</Typography>*!/*/}
            {/*        <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '24px', color: '#ffffff' }}>*/}
            {/*            <Typography sx={{ fontSize: 30, fontWeight: 400 }}>Exclusive offer for OEO attendees</Typography>*/}
            {/*            <ValueProp name="Ransomware Protection" description="Prioritize changes to reduce the likelihood of a ransomware attack" />*/}
            {/*            <ValueProp name="Remote Operators" description="Address remote configuration issues before the attackers exploit them." />*/}
            {/*            <ValueProp name="Compliance" description="Meet security requirements like PCI and HIPAA with our continuous monitoring, vulnerability scanning, and penetration testing." />*/}
            {/*            <ValueProp name="Self Hosted TAS Systems" description="Identify security issues with your telecom software." />*/}
            {/*        </Box>*/}
            {/*        <Button href="https://savvycal.com/justinmassey/chat-with-justin" variant="contained" color="white" size="large">Schedule a call</Button>*/}
            {/*    </Box>*/}
            {/*</Box>*/}
            <SectionSocialProof />
            {/*  why section */}
            <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  background: 'url(/images/operator-2.webp)', boxShadow: 'inset 0 0 0 1000px rgba(4,18,37,.95)', backgroundSize: 'cover'  }}>
                <Box sx={{ display: 'flex', flexDirection: 'row',}}>
                    <div className="flex flex-col max-w-[800px] py-64px gap-32px px-24px">
                    {/*<Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', paddingTop: '48px', paddingBottom: '48px',  paddingRight: '24px',  paddingLeft: '24px',*/}
                    {/*    maxWidth: '800px', gap: '48px', color: '#ffffff' }}>*/}
                        <h2 className="text-3xl font-bold text-white sm:text-4xl xl:text-3xl">Don't have a Chief Security Officer? We act as one.</h2>
                        {/*<Typography variant="h2" sx={{ fontWeight: '400' }}>Don't have a Chief Security Officer? We act as one.</Typography>*/}
                        <Box sx={{  display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '16px', color: '#ffffff' }}>
                            <ValueProp
                                name="We know the answering service industry."
                                description="Our founder has been working with call centers since 2007 and has presented at industry conferences."
                            />
                            <ValueProp
                                name="We analyze your business operations."
                                description="We work with your operators, supervisors, and business leaders to identify what security changes we can make to improve your security, but not get in the way of doing business."
                            />
                            <ValueProp
                                name="We keep it simple."
                                description="We don't expect you to be an IT or security expert. We use terminology that you can relate to."
                            />
                            <ValueProp
                                name="We work with your systems."
                                description="Every answering service is unique. We adapt to a wide range of systems and can provide security recommendations on them all."
                            />

                        </Box>
                        {/*<Button href="https://savvycal.com/justinmassey/chat-with-justin" variant="contained" color="white" size="large">Schedule a call</Button>*/}
                        {/*<EmailFormSubmission theme="dark" align="left">*/}
                        {/*    Register*/}
                        {/*</EmailFormSubmission>*/}
                    </div>
                </Box>
            </Box>
            <SectionProtect />
        </div>
    )
}