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
import FAQ from "@/components/FAQ";
import ContentGateForm from "@/components/forms/ContentGateForm";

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
        body: 'Before this course, I could use ChatGPT, but I struggled to make it actually do something useful beyond just answering questions. After taking this course, I now understand how to connect AI responses to real-world actions—whether that\'s fetching data, automating tasks, or integrating with other systems.',
        author: {
            name: 'Taylor Mann',
            // role: 'Technical Lead',
            // imageUrl: '/images/testimonials/michael-rodriguez.jpg',
        },
    },
    {
        body: 'At first, we weren\'t sure how to make AI work in a way that actually helps our team. Now, we understand how to use OpenAI\'s API to gather information, process requests, and connect with our other tools—turning it into a real solution, not just a chatbot.',
        author: {
            name: 'Victor Negron',
            // role: 'Call Center Manager',
            // imageUrl: '/images/testimonials/amanda-foster.jpg',
        },
    },
];

const faqs = [
    {
        question: "What technical knowledge do I need for this course?",
        answer: "Basic programming knowledge is helpful but not required. We'll guide you through setting up and using tools like OpenAI's API, Twilio Studio, and other integration platforms with step-by-step instructions.",
    },
    {
        question: "How long does it take to implement an AI agent?",
        answer: "The implementation time varies depending on your specific needs. A basic setup can be completed in 1-2 weeks, while more complex integrations might take 3-4 weeks. The course is self-paced, allowing you to learn and implement at your own speed.",
    },
    {
        question: "Will this replace our human agents?",
        answer: "No, AI agents are designed to augment, not replace, human agents. They handle routine tasks and initial interactions, allowing your human agents to focus on more complex, high-value interactions that require empathy and critical thinking.",
    },
    {
        question: "How does the pricing work?",
        answer: "The course includes all necessary training materials and support. For the AI implementations, you'll need accounts with services like OpenAI and Twilio, which have their own pricing models. We'll cover cost optimization strategies in the course.",
    },
    {
        question: "Can I integrate this with my existing answering service software?",
        answer: "Yes, we cover integration with popular platforms like Amtelco and Startel. The course includes specific modules on API integration and custom solutions for different software environments.",
    }
];

function LeftColumn() {
    return (
        <div>
            {/* <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
            AI Agents for Answering Services
            </span> */}
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
            Keep Clients from Switching to AI-Powered Competitors
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
            {/* Automate Routine Calls, So Humans Handle the Rest */}
            AI Agents Built for Answering Services
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Do you want to stay competitive, keep clients from switching to AI-powered competitors, and handle call surges without overstaffing? Our AI agents help you scale efficiently.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            They answer calls instantly, automate data collection, and integrate with Amtelco, Startel, and other tools so your team can focus on high-value tasks.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            With Relay Hawk, you can handle more calls, reduce operational strain, and enhance the caller experience—all without replacing your agents.
            </p>
        </div>
    )
}

function RightColumn({hsFormId}) {
    return (
        <div>
            <ContentGateForm
                title="Request early access"
                hsFormId={hsFormId}
                submitButtonText={
                    <>
                        Request early access
                    </>
                }
                onFormSubmittedText="You will receive an email with more information."
                actionText="requesting access"
                showPrivacyPolicy={true}
                showTermsOfService={false}
            >
            </ContentGateForm>
        </div>
    )
}

export default function Page({}) {
    const pageTitle = "AI Agents Built for Answering Services"
    const description = `Sign up to get access to AI agents built for answering services.`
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
        <TwoColumns leftColumn={<LeftColumn />} rightColumn={<RightColumn hsFormId={hsFormId} />} />
        <TestimonialsGrid testimonials={courseTestimonials} />
        <FAQ 
            title="Frequently Asked Questions" 
            faqs={faqs}
            className="mt-32px"
            variant="dark"
        />
        <SectionSocialProof />
        <Footer />
        </div>
        </>
    )
}