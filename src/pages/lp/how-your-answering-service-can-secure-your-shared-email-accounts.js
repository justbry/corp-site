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

function LetsTalk({alignment = 'center'}) {
    const registration_url = "https://us06web.zoom.us/meeting/register/tZYoc-6srzsjGtUzPkeD2lrVo6DZM6A9eVHQ#/registration"

    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();
    const alignmentStyle = alignment === 'left' ? 'justify-left' : 'justify-center';


    const onSubmit = async (data) => {
        try {
            setSubmitted(true);
            // we can't change the window location because we need there is a race condition with the HubSpot js to submit the form information to HubSpot
            window.open(registration_url, '_blank');
        } catch (error) {
            console.error(error);
        }
    };

    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                We are opening a new tab for you to complete the registration. If you the new tab does not open, <a href={registration_url} className="underline text-rh-blue-700">click here</a>.
            </div>
        );
    } else {
        return (
            <form name="WebinarSharedEmailAccounts" className={`WebinarSharedEmailAccounts flex flex-row ${alignmentStyle} items-start gap-2 w-full`} onSubmit={handleSubmit(onSubmit)}>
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

function ValueProp(props) {
    return (
        <div>
            <h3 className="text-xl font-medium">{props.name}</h3>
            <p className="text-base font-normal text-rh-neutral-200">{props.description}</p>
        </div>
    );
}


export default function Home() {
    
    const title = "How Your Answering Service Can Secure Shared Email Accounts";
    const description = "Learn about the risks of using shared email accounts, find out about safer options, and learn how to easily add MFA to protect your shared accounts in our upcoming webinar."
    const url = "https://www.relayhawk.com/lp/how-your-answering-service-can-secure-your-shared-email-accounts"
    const imageURL = "https://www.relayhawk.com/images/how-your-answering-service-can-secure-shared-email-accounts.png"

    const valuePropsData = [
        { name: "Understanding the Risks of Shared Email Accounts", description: "Uncover the hidden dangers these accounts pose to your business, from increased vulnerability to security breaches to potential regulatory compliance issues. Learn why this is a risk to your business and why you should make changes." },
        { name: "Alternatives to the Way You Are Sharing Accounts Now", description: "Dive into secure and efficient account management practices. We’ll explore practical alternatives to shared email accounts, providing options that can significantly enhance your operational security and efficiency." },
        { name: "A Secure Way You Can Implement MFA on Your Shared Email Account", description: "Despite the inherent risks, if shared email accounts are necessary for your operations, learn how to safeguard them with Multi-Factor Authentication. This will not be a generic discussion on MFA. We’ll guide you through the steps to implement MFA that will work for companies that must share the MFA codes with many employees." }
    ];

    const whyAttendList = [
        'Gain insights into the security vulnerabilities of shared email accounts and their impact on your business.',
        'Discover practical, secure alternatives to improve your operational practices.',
        'Learn how to implement MFA that will work for companies that must share the MFA codes with many employees.'
    ];

    const whoShouldAttendReasonsList = [
        'Enhance their security posture.',
        'Streamline operational efficiency.',
        'Ensure compliance with industry regulations like HIPAA and PCI.'
    ];

  return (
    <>
      <Head>
        <title>{title} | Relay Hawk</title>
          <link rel="canonical" href={url} />
          <meta name="title" property="og:title" content={title} />
          <meta name="description" property="og:description" content={description} />
          <meta name="url" property="og:url" content={url} />
          <meta name="image" property="og:image" content={imageURL} />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={imageURL} />
      </Head>
      <div>
        <NavBar></NavBar>
        {/*  Contact section */}
        {/*  todo: i feel like the there needs to be a "webinar" tag above the h1*/}
          <div className="flex flex-col justify-center items-center">
              <div className="flex flex-col items-center pt-32 pb-32 max-w-screen-lg gap-8 px-3 sm:pt-48 sm:pb-48">
                  <div className="flex flex-col items-center max-w-screen-lg gap-4px px-3">
                  <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-gray-600 ring-1 ring-gray-900/10 hover:ring-gray-900/20">
                      WEBINAR
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl text-center">{title}</h1>
                  </div>
                      <p className="text-2xl leading-8 text-rh-neutral-800 text-center">Register now and save your spot for our webinar on Feb 27 at 4:00 PM EST.</p>
                  <LetsTalk />
              </div>
              <div className="flex flex-col justify-center items-center bg-cover bg-center relative w-full shadow-rh-blue-transparent" style={{backgroundImage: 'url(/images/operator-1.webp)'}}>
                  <div className="flex flex-col items-start max-w-screen-md gap-12 text-white px-6 py-12 sm:py-16 lg:px-8">
                      <p className="text-lg font-normal">Join us for a webinar created for telephone answering service (TAS) owners, management, and IT teams interested in best practices to secure shared email accounts like those used for dispatch, billing, and support. Discover new strategies and insights to navigate the challenges of shared email accounts, explore secure alternatives, and learn how to implement Multi-Factor Authentication (MFA) on these shared accounts without causing operational issues with your dispatchers and agents. </p>
                      <div className="flex flex-col items-start gap-8">
                          {/* Mapping over valuePropsData to render ValueProp components */}
                          {valuePropsData.map((valueProp, index) => (
                              <ValueProp key={index} name={valueProp.name} description={valueProp.description} />
                          ))}
                      </div>
                  </div>
              </div>
              <div className="flex flex-col justify-center items-center bg-cover bg-center relative w-full" >
                  <div className="flex flex-col items-start max-w-screen-md gap-12 text-rh-neutral-900 px-6 py-12 sm:py-16 lg:px-8">
                      <div className="flex flex-col gap-16px">
                          <h2 className="bold text-xl">Why attend?</h2>
                          <div className="flex flex-col gap-8px">
                              <div className="pl-16px">
                                  <ul className="list-disc">
                                      {/* Map over the eventReasonsMap and render each reason as a list item */}
                                      {whyAttendList.map((reason, index) => (
                                          <li key={index}>{reason}</li>
                                      ))}
                                  </ul>
                              </div>
                          </div>
                      </div>
                      <div className="flex flex-col gap-16px">
                          <h2 className="bold text-xl">Who should attend?</h2>
                          <div className="flex flex-col gap-8px">
                              <p>Owners, management, and IT teams of Telephone Answering Services seeking to:</p>
                              <div className="pl-16px">
                                  <ul className="list-disc">
                                      {/* Map over the eventReasonsMap and render each reason as a list item */}
                                      {whoShouldAttendReasonsList.map((reason, index) => (
                                          <li key={index}>{reason}</li>
                                      ))}
                                  </ul>
                              </div>
                          </div>
                      </div>
                      <div className="flex flex-col gap-32px items-center w-full text-center">
                          <p>Register now and take one step towards a more secure, efficient, and compliant answering service.</p>
                      <LetsTalk  />
                      </div>
                  </div>
              </div>

          </div>

          <Footer />
      </div>
    </>
  )
}
