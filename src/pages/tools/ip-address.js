import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import React, {useRef, useState} from 'react'
import FileCopyIcon from '@mui/icons-material/FileCopy';
import {useForm} from "react-hook-form";
import { ArrowPathIcon, CloudArrowUpIcon, LockClosedIcon } from '@heroicons/react/20/solid'
import Head from "@/components/Head";


function IPSearch(props) {
    const [ipAddress, setIpAddress] = useState('');
    const [message, setMessage] = useState('');

    function isValidIP(ip) {
        // Split the IP address string into parts by the dot
        const parts = ip.split('.');

        // Check if the IP address has exactly four parts
        if (parts.length !== 4) {
            return false;
        }

        // Check each part of the IP address
        for (let part of parts) {
            // Attempt to convert the part to a number
            const num = parseInt(part, 10);

            // Check if the part is a number, is not leading with zeros unless it's exactly '0', and is within the 0-255 range
            if (isNaN(num) || num.toString() !== part || num < 0 || num > 255) {
                return false;
            }
        }

        // If all parts are valid, return true
        return true;
    }

    function isPrivateIP(ip) {
        var parts = ip.split('.');
        return parts[0] === '10' ||
            (parts[0] === '172' && (parseInt(parts[1], 10) >= 16 && parseInt(parts[1], 10) <= 31)) ||
            (parts[0] === '192' && parts[1] === '168');
    }


    // const [submitted, setSubmitted] = React.useState(false);
    const { handleSubmit, formState: { errors }, reset } = useForm();


    const onSubmit = async (event) => {
        event.preventDefault();  // Prevent the default form submission behavior
        if (!isValidIP(ipAddress)) {
            setMessage("This is not a valid IPv4 address.");
            return;
        }

        const result = isPrivateIP(ipAddress);
        if (result) {
            setMessage("This is an internal IP address.");
        } else {
            setMessage("This is an external IP address.");
        }
    };


        return (
            <div className="flex flex-col sm:flex-col  justify-center items-center gap-2 w-full">
                <div className="text-rh-neutral-700 text-center ">
                    Enter the IP address you want to learn more about.
                </div>
                <form onSubmit={onSubmit}>
                <div className="flex flex-col sm:flex-row  justify-center items-start gap-2 w-full">
                        <input
                            type="text"
                            name="ip-address"
                            id="ip-address"
                            className="block w-full rounded-md border-0 py-3 pr-10 text-rh-neutral-900 placeholder:text-rh-blue-500 h-12 sm:text-sm sm:leading-6 bg-white shadow-sm ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 placeholder:text-rh-neutral-400"
                            value={ipAddress}
                            onChange={(e) => setIpAddress(e.target.value)}
                        />
                        <button
                            className="rounded-md w-full sm:w-[200px] bg-rh-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                            type="submit"
                            // onClick={() => handleSubmit(onSubmit)()}
                        >
                            Search
                        </button>

                </div>
                </form>
                <div className="text-center">
                    {message}
                </div>
            </div>
        );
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


function ReadBlog() {
    return (
        <div className="bg-rh-blue-700 w-full">
            <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Are you troubleshooting authentication logs?
                    </h2>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-rh-blue-100">
                        Relay Hawk can help you better understand your authentication logs and ensure that accurate information is included in the logs.
                    </p>
                    <div className="mt-10 flex items-center justify-center gap-x-6">
                        <a
                            href="https://meetings.hubspot.com/justin-massey/authentication-log-review"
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
    const pageTitle = "What is this IP address?"
    const description = `Learn about an IP using Relay Hawk's IP address search tool.`
    const url = "https://www.relayhawk.com/tools/ip-address"
    const imageURL = "https://www.relayhawk.com/images/ip-search.png"

  return (
    <>
        <Head
            description={description}
            title={pageTitle}
            url={url}
            imageURL={imageURL}
        />
      <div>
        <NavBar></NavBar>
        <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
            <div className="flex flex-col items-center pb-[110px] pt-32px md:pt-[150px] lg:pt-[180px] max-w-screen-lg gap-32px px-12px">
                <h1 className="text-5xl font-bold tracking-tight text-rh-blue-900 sm:text-5xl text-center">What is this IP address?</h1>
                <h2 className="text-2xl leading-8 text-rh-blue-800 text-center">Learn about an IP using Relay Hawk's IP address search tool.</h2>
                <IPSearch />
            </div>
            <ReadBlog />
            {/*<BookMeeting />*/}
        </Box>
          <Footer />
      </div>
    </>
  )
}
