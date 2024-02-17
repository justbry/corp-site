import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Home.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Button, TextField, Typography} from "@mui/material";
import {createTheme} from "@mui/material";
import Footer from "@/components/footer";
import * as React from "react";
import CheckIcon from '@mui/icons-material/Check';
import Link from "@mui/material/Link";
import {useForm} from "react-hook-form";

function LetsTalk(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const onSubmit = async (data) => {
        try {
            setSubmitted(true);
        } catch (error) {
            console.error(error);
        }
    };

    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you for registering! We will send you a calendar invite with the webinar information.
            </div>
        );
    } else {
        return (
            <form name="2023TASCyberSecurityReport" className="flex flex-row justify-center items-start gap-2 w-full" onSubmit={handleSubmit(onSubmit)}>
                <div className="relative w-1/2 max-w-[300px]">
                    <label htmlFor="email" className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
                        E-mail
                    </label>
                    <input
                        type="text"
                        name="email"
                        id="email"
                        className="block w-full rounded-md border-0 py-3 text-rh-neutral-900 h-12 sm:text-sm sm:leading-6 bg-white shadow-sm ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 placeholder:text-rh-neutral-400"
                        placeholder="your.name@answeringservice.com"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "This does not look like a valid email address."
                            }
                        })}
                    />
                    {errors.email && (
                        <div className="text-rh-red-200">
                            {errors.email.message}
                        </div>
                    )}
                </div>
                <button
                    type="submit"
                    className="rounded-md bg-rh-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                >
                    Register
                </button>
            </form>
        );
    }
}



export default function Home() {
  return (
    <>
      <Head>
        <title>How Your Answering Services Can Secure Your Shared Email Accounts | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/lp/how-your-answering-services-can-secure-your-shared-email-accounts" />
          <meta name="title" property="og:title" content="How Your Answering Services Can Secure Your Shared Email Accounts" />
          {/* todo */}
          {/*<meta name="description" property="og:description" content="See how your answering service's cybersecurity compares to the rest of the industry." />*/}
          {/*<meta name="url" property="og:url" content="https://www.relayhawk.com/lp/telephone-answering-services-cybersecurity-report" />*/}
          {/* todo: add image*/}
          {/*<meta name="image" property="og:image" content="https://www.relayhawk.com/images/2023-answering-service-cybersecurity-report.png" />*/}
          {/*<meta name="type" property="og:website" content="website" />*/}

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="How Your Answering Services Can Secure Your Shared Email Accounts" />
          {/* todo: this */}
          {/*<meta name="twitter:description" content="See how your answering service's cybersecurity compares to the rest of the industry." />*/}
          {/* todo: add image*/}
          {/*<meta name="twitter:image" content="https://www.relayhawk.com/images/2023-answering-service-cybersecurity-report.png" />*/}
      </Head>
      <div>
        <NavBar></NavBar>
        {/*  Contact section */}
        {/*  todo: i feel like the there needs to be a "webinar" tag above the h1*/}
          <div className="flex flex-col justify-center items-center">
              <div className="flex flex-col items-center pt-32 pb-32 max-w-screen-lg gap-8 px-3 sm:pt-48 sm:pb-48">
                  <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl text-center">How Your Answering Service Can Secure Your Shared Email Accounts</h1>
                  <p className="text-2xl leading-8 text-rh-neutral-800 text-center">Register now and save your spot for our webinar on Feb 27 at 4:00 PM EST.</p>
                  <LetsTalk />
              </div>
          </div>

          <Footer />
      </div>
    </>
  )
}
