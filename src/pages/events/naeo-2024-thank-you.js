import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
// import * as React from "react";
import Event from "@/pages/events/components/naeo-event";
import Head from "@/components/Head";
import React, { useCallback, useRef } from "react";
import BlogCard from "@/pages/blog/components/BlogCard";

const ThankYou = () => {
    const posts = [
        {
            id: 9,
            title: 'Don’t End up in the Junk Folder - Authenticate Your Emails With SPF, DKIM, and DMARC',
            href: '/blog/a-guide-to-authenticate-emails-with-spf-dkim-and-dmarc',
            description:
                'Learn how to meet the requirements for authenticating emails or your messages could end up in your sales prospects’ or customers\' spam filters.',
            imageUrl:
                '/blog/hero-email-authentication.png',
            date: 'Feb 2, 2024',
            datetime: '2024-02-02',
            category: {},
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            }
        },
        {
            id: 2,
            title: 'ATSI and Relay Hawk Announce a Partnership',
            href: '/blog/atsi-and-relay-hawk-partnership-announcement',
            description:
                'Learn how ATSI and Relay Hawk\'s partnership provides comprehensive security solutions tailored to the unique needs of answering services.',
            imageUrl:
                '/blog/atsi-and-relay-hawk-partnership-announcement.png',
            date: 'Aug 1, 2023',
            datetime: '2023-08-01',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 3,
            title: 'Disclosing Security Vulnerabilities to Answering Service Vendors',
            description:
                'Learn how Relay Hawk discloses software vulnerabilities in TAS vendors\' software.',
            href: '/blog/disclosing-security-vulnerabilities-to-answering-service-vendors',
            imageUrl:
                '/blog/disclosing-security-vulnerabilities-to-answering-service-vendors.png',
            date: 'Jul 18, 2023',
            datetime: '2023-07-18',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        }]

    const sliderRef = useRef(null);

    const handlePrev = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slidePrev();
    }, []);

    const handleNext = useCallback(() => {
        if (!sliderRef.current) return;
        sliderRef.current.swiper.slideNext();
    }, []);

    return (
        <>
            <section className="py-32px lg:py-[120px] dark:bg-dark">
                <div className="container mx-auto relative max-w-[1200px] px-16px">
                    <div className="-mx-4 flex flex-wrap">
                        <div className="w-full px-4">
                            <div className="mb-[60px] ">
                <span className="text-primary mb-2 block font-semibold text-3xl">
                  You are registered!
                </span>
                                <span className="text-primary mb-32px block text-md ">
                  You will receive an email with information on how to join the webinar.
                {/*                    In the meantime, you may find these related blog posts helpful to your organization. */}
                </span>
                                <span className="text-primary mb-32px block text-md ">
                                    If you would like to book a meeting with the founder of Relay Hawk to discuss your answering service's cybersecurity, you can do so <a className=" text-rh-blue-500" href="https://savvycal.com/justinmassey/chat-with-justin">here</a>.
                </span>
                                <h2 className="text-rh-blue-900 text-3xl leading-[1.208] font-bold sm:text-3xl md:text-3xl">
                                    Related Blogs
                                </h2>
                                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                                    {posts.map((post) => (
                                        <BlogCard post={post} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
};

// export default Portfolio2;

const PortfolioCard = ({ subtitle, link, title, details, button, image }) => {
    return (
        <div className="overflow-hidden rounded-xl">
            <div>
                <img src={image} alt="image" className="w-full" />
            </div>
            <div className="bg-rh-blue-900 relative z-10 p-8 sm:p-9 lg:p-8 lg:px-6 xl:p-9">
        <span className="text-white mb-4 inline-block rounded-md bg-white/10 py-1 px-4 text-sm font-medium">
          {subtitle}
        </span>
                <h3>
                    <a
                        href={link}
                        className="mb-3 block text-2xl font-bold text-white hover:opacity-70"
                    >
                        {title}
                    </a>
                </h3>
                <p className="mb-7 text-base text-white">{details}</p>
                <a
                    href={link}
                    className="hover:text-primary rounded-md border border-white/30 py-[10px] px-7 text-sm font-medium text-white transition hover:border-white hover:bg-white"
                >
                    {button}
                </a>
                <div className="absolute right-1 bottom-2 z-[-1]">
                    <svg
                        width="25"
                        height="60"
                        viewBox="0 0 25 60"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <ellipse
                            cx="1.23441"
                            cy="1.30563"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="1.23441"
                            cy="12.7953"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="1.23441"
                            cy="24.2846"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="1.23441"
                            cy="35.7743"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="1.23441"
                            cy="47.2639"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="1.23441"
                            cy="58.4922"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="12.0973"
                            cy="1.30563"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="12.0973"
                            cy="12.7953"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="12.0973"
                            cy="24.2846"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="12.0973"
                            cy="35.7743"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="12.0971"
                            cy="47.2639"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="12.0971"
                            cy="58.4922"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="22.96"
                            cy="1.30563"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="22.96"
                            cy="12.7953"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="22.96"
                            cy="24.2846"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="22.96"
                            cy="35.7743"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="22.9602"
                            cy="47.2639"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                        <ellipse
                            cx="22.9602"
                            cy="58.4922"
                            rx="1.23441"
                            ry="1.30563"
                            fill="white"
                        />
                    </svg>
                </div>
            </div>
        </div>
    );
};

export default function Home() {
    const eventName = "NAEO Annual Conference"
    const year = "2024"
    const pageTitle = `${year} ${eventName}`
    const description = `Learn how Relay Hawk is securing answering services at the ${year} ${eventName}.`
    const url = "https://www.relayhawk.com/events/naeo-2024"
    const imageURL = "https://www.relayhawk.com/images/naeo-annual-conference.png"

  return (
    <>
        <Head
            description={description}
            title={pageTitle}
            url={url}
            imageURL={imageURL}
        />
        <div className="flex flex-col">
        <NavBar></NavBar>
            <ThankYou />
        {/*  Contact section */}

          <Footer />
        </div>
    </>
  )
}
