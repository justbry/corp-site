import Head from 'next/head'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import React, {useRef, useState} from 'react'
import FileCopyIcon from '@mui/icons-material/FileCopy';
import {useForm} from "react-hook-form";
import { ArrowPathIcon, CloudArrowUpIcon, LockClosedIcon } from '@heroicons/react/20/solid'


function SeeResults(props) {
    function generateRandomPrefix(length) {
        const characters = '0123456789abcdefghijklmnopqrstuvwxyz';
        let prefix = '';
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            prefix += characters[randomIndex];
        }
        prefix = `${prefix.slice(0, 8)}-${prefix.slice(8)}`;
        return prefix;
    }

    const RandomEmailPrefix = (prefix) =>  {
        return `${prefix}@ismyemailauthenticated.com`;
    }

    const [emailPrefix, setEmailPrefix] = useState(generateRandomPrefix(12));
    const [email, setEmail] = useState(RandomEmailPrefix(emailPrefix));

    const [submitted, setSubmitted] = React.useState(false);
    const { handleSubmit, formState: { errors }, reset } = useForm();

    const navigateToURL = function () {
        window.location.href = '/tools/email-authentication/'+emailPrefix;
    }

    const onSubmit = async (data) => {
        try {
            // setSubmitted(true);
            navigateToURL();
        } catch (error) {
            console.error(error);
        }
    };


    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you for requesting the report! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className="text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.
            </div>
        );
    } else {
        return (
            <div className="flex flex-col sm:flex-col  justify-center items-center gap-2 w-full">
                <div className="text-rh-neutral-700 text-center ">
                    Send an email from your email client or software that sends emails to the email address below.
                </div>
                <div className="flex flex-col sm:flex-row  justify-center items-start gap-2 w-full">
                    <CopyInputField email={email} />
                    <button
                        className="rounded-md w-full sm:w-[200px] bg-rh-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                        onClick={() => handleSubmit(onSubmit)()}
                    >
                        See Results
                    </button>
                </div>
                <div className="text-rh-neutral-700 text-center text-sm">
                    By sending an email to this address, you agree to our <a className="text-rh-blue-500 " href="/legal/privacy-policy">privacy policy</a>.
                </div>
            </div>
        );
    }
}



const CopyInputField = ({email}) => {
    const inputField = useRef(null);

    const copyPlaceholderTextToClipboard = () => {
        if (inputField.current) {
            const textToCopy = inputField.current.value;

            // Create a temporary input element, set its value to the text to copy, and select it
            const tempInput = document.createElement('input');
            document.body.appendChild(tempInput);
            tempInput.value = textToCopy;
            tempInput.select();

            try {
                // Execute the copy command
                document.execCommand('copy');
                alert('Email copied to clipboard');
            } catch (err) {
                console.error('Error copying text to clipboard:', err);
                alert('Failed to copy email to clipboard');
            } finally {
                // Clean up and remove the temporary input element
                document.body.removeChild(tempInput);
            }
        }
    };

    return (
        <div className="relative w-full sm:max-w-[300px]">
            {/*<label htmlFor="email" className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">*/}
            {/*    Send an email to this address*/}
            {/*</label>*/}
            <input
                type="text"
                name="email-authentication-address"
                id="email-authentication-address"
                className="block w-full rounded-md border-0 py-3 pr-10 text-rh-neutral-900 placeholder:text-rh-blue-500 h-12 sm:text-sm sm:leading-6 bg-white shadow-sm ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 placeholder:text-rh-neutral-400"
                value={email}
                ref={inputField}
                readOnly
            />
            <span
                className="absolute right-0 top-0 h-full flex items-center pr-2 cursor-pointer text-rh-blue-500 hover:text-blue-600"
                onClick={copyPlaceholderTextToClipboard}
            >
                <FileCopyIcon />
            </span>
        </div>
    );
};

const features = [
    {
        name: 'Push to deploy',
        description:
            'Commodo nec sagittis tortor mauris sed. Turpis tortor quis scelerisque diam id accumsan nullam tempus. Pulvinar etiam lacus volutpat eu. Phasellus praesent ligula sit faucibus.',
        href: '#',
        icon: CloudArrowUpIcon,
    },
    {
        name: 'SSL certificates',
        description:
            'Pellentesque enim a commodo malesuada turpis eleifend risus. Facilisis donec placerat sapien consequat tempor fermentum nibh.',
        href: '#',
        icon: LockClosedIcon,
    },
    {
        name: 'Simple queues',
        description:
            'Pellentesque sit elit congue ante nec amet. Dolor aenean curabitur viverra suspendisse iaculis eget. Nec mollis placerat ultricies euismod ut condimentum.',
        href: '#',
        icon: ArrowPathIcon,
    },
]

function Overview() {
    return (
        <div className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-600">Deploy faster</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Everything you need to deploy your app
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Quis tellus eget adipiscing convallis sit sit eget aliquet quis. Suspendisse eget egestas a elementum
                        pulvinar et feugiat blandit at. In mi viverra elit nunc.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {features.map((feature) => (
                            <div key={feature.name} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                    <feature.icon className="h-5 w-5 flex-none text-indigo-600" aria-hidden="true" />
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                    <p className="flex-auto">{feature.description}</p>
                                    <p className="mt-6">
                                        <a href={feature.href} className="text-sm font-semibold leading-6 text-indigo-600">
                                            Learn more <span aria-hidden="true">→</span>
                                        </a>
                                    </p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    )
}

function ReadBlog() {
    return (
        <div className="bg-rh-blue-700 w-full">
            <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Want to discuss
                        <br />
                        email authentication?
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-rh-blue-100">
                        Relay Hawk can help you with your email authentication needs. Book a meeting with us to discuss how we can help you.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href="https://meetings.hubspot.com/justin-massey/email-security-review"
                            className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-rh-blue-700 shadow-sm hover:bg-rh-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Book a meeting
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}


function BookMeeting() {
    return (
        <div className="bg-white w-full">
            <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-rh-blue-900 sm:text-4xl">
                        Want to learn more about
                        <br />
                        email authentication?
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-rh-blue-700">
                        Email authentication is complicated, but we've got you covered. Read our blog post to learn why you need to authenticate your emails and how to do it.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href="/blog/a-guide-to-authenticate-emails-with-spf-dkim-and-dmarc"
                            className="rounded-md bg-rh-blue-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        >
                            Read our blog post
                        </a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Detect Email Authentication Issues | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/tools/email-authentication" />
          <meta name="title" property="og:title" content="Detect Email Authentication Issues" />
          <meta name="description" property="og:description" content="Don't end up in junk mail. Identify email authentication issues in under two minutes." />
          <meta name="url" property="og:url" content="https://www.relayhawk.com/tools/email-authentication" />
          {/* todo: add image*/}
          <meta name="image" property="og:image" content="https://www.relayhawk.com/images/email-authentication.png" />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="Detect Email Authentication Issues" />
          <meta name="twitter:description" content="Don't end up in junk mail. Identify email authentication issues in under two minutes." />
          {/* todo: add image*/}
          <meta name="twitter:image" content="https://www.relayhawk.com/images/email-authentication.png" />
      </Head>
      <div>
        <NavBar></NavBar>
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            <div className="flex flex-col items-center pb-[110px] pt-32px md:pt-[150px] lg:pt-[180px] max-w-screen-lg gap-32px px-12px">
                <h1 className="text-5xl font-bold tracking-tight text-rh-blue-900 sm:text-5xl text-center">Identify email authentication issues in under two minutes</h1>
                <h2 className="text-2xl leading-8 text-rh-blue-800 text-center">Detect email authentication issues with SPF, DKIM, and DMARC and determine whether you pass or fail with three simple checks.</h2>
                <SeeResults />
            </div>
            {/*<Overview />*/}
            <ReadBlog />
            <BookMeeting />
        </Box>
          <Footer />
      </div>
    </>
  )
}
