import WebinarForm from "@/components/forms/WebinarForm";
import CourseForm from "@/components/forms/CourseForm";
import Webinar from "@/pages/webinars/components/webinar";
import * as React from "react";
import TwoColumns from "@/components/landing-pages/two-columns";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionSocialProof from "@/components/SectionSocialProof";
import TestimonialsGrid from "@/components/TestimonialsGrid";

const courseTestimonials = [
    {
        body: 'Before this course, AI-powered automation seemed complex and out of reach. Now, we have a clear strategy, know what to look for in AI bots, and understand how to troubleshoot issues, making our transition to automation much more seamless.',
        author: {
            name: 'Nicholas Davis',
            // role: 'Operations Director',
            // imageUrl: '/images/testimonials/sarah-chen.jpg',
        },
    },
    {
        body: 'Before this course, I could use ChatGPT, but I struggled to make it actually do something useful beyond just answering questions. After taking this course, I now understand how to connect AI responses to real-world actions—whether that’s fetching data, automating tasks, or integrating with other systems.',
        author: {
            name: 'Taylor Mann',
            // role: 'Technical Lead',
            // imageUrl: '/images/testimonials/michael-rodriguez.jpg',
        },
    },
    {
        body: 'At first, we weren’t sure how to make AI work in a way that actually helps our team. Now, we understand how to use OpenAI’s API to gather information, process requests, and connect with our other tools—turning it into a real solution, not just a chatbot.',
        author: {
            name: 'Victor Negron',
            // role: 'Call Center Manager',
            // imageUrl: '/images/testimonials/amanda-foster.jpg',
        },
    },
];

function LeftColumn() {
    return (
        <div>
            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                Course for Call Centers
            </span>
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                Become an Expert in AI Technologies for Answering Services
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
                Starts on March 17, 2025
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Want to unlock the full potential of AI in your answering service? Learn how to craft effective system prompts, understand real-time API interactions, and become an expert in the technologies that power modern AI call centers.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            You'll gain hands-on experience with OpenAI's real-time audio streaming, learn the intricacies of Speech-to-Text processing with tools like Deepgram, and understand how Text-to-Speech systems like ElevenLabs create natural-sounding voices.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            By the end of this course, you'll understand how to write effective system prompts that get consistent results, how to optimize real-time audio processing, and how to evaluate and implement AI technologies in your call center environment.
            </p>
        </div>
    )
}

export default function Page({}) {
    const pageTitle = "How to Build an AI-Powered Phone Bot - A Relay Hawk Course"
    const description = `Sign up to learn how to build an AI-Powered phone bot.`
    const url = "https://www.relayhawk.com/ai"
    const hsFormId = "CourseHowToBuildAnAiPoweredPhoneBot"
    // const imageURL = "https://www.relayhawk.com/images/how-to-build-an-ai-powered-phone-bot.png"
    const imageURL = "tbd"
    return (
        <>
        <Head
                description={description}
                title={pageTitle}
                url={url}
                imageURL={imageURL}
            />
            <div className="flex flex-col">
            <NavBar isLandingPage={true}></NavBar>
        <TwoColumns leftColumn={<LeftColumn />} rightColumn={<CourseForm hsFormId={hsFormId} />} />
        <TestimonialsGrid testimonials={courseTestimonials} />
        <SectionSocialProof />
        <Footer />
        </div>
        </>
    )
}