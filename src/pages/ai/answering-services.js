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
import BentoGrid from '@/components/BentoGrid';
import FeatureGrid from '@/components/FeatureGrid';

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
    // {
    //     question: "What technical knowledge do I need for this course?",
    //     answer: "Basic programming knowledge is helpful but not required. We'll guide you through setting up and using tools like OpenAI's API, Twilio Studio, and other integration platforms with step-by-step instructions.",
    // },
    {
        question: "What happens when I sign up for early access?",
        answer: "You will be added to a waitlist and we will set up time to onboard you to the platform. ",
    },
    {
        question: "Is there any cost to get early access?",
        answer: "No, there is no cost to get early access.",
    },
    {
        question: "How long will it take me to implement an AI agent?",
        answer: "In under 15 minutes, you can integrate your Amtelco or Startel system with your new AI agent and route live calls to it.",
    },
    {
        question: "Do I need to be experienced with AI to implement your AI agent?",
        answer: "No, you do not need to be experienced with AI to implement our AI agent. Our web interface is easy to use and we have an AI assistant that can configure your AI agents for you."
    },
    {
        question: "Can you import existing call scripts from Amtelco or Startel?",
        answer: "Yes, we can import existing call scripts from Amtelco or Startel.",
    },
    // {
    //     question: "Will this replace our human agents?",
    //     answer: "AI agents are designed to augment, not replace, human agents. They handle routine tasks and initial interactions, allowing your human agents to focus on more complex, high-value interactions that require empathy and critical thinking.",
    // },
    {
        question: "How does the pricing work?",
        answer: "Relay Hawk will work with you to determine what pricing model works best for your business. Please sign up for early access, and we will discuss your needs.",
    },
    {
        question: "Can I integrate this with my existing answering service software?",
        answer: "Yes, we include integrations with popular platforms like Amtelco and Startel. Our platform makes it easy to integrate with your existing systems.",
    },
    {
        question: "If I'm running Amtelco, do I need a license to the Amtelco IS API to send messages from Relay Hawk's AI agents to my Amtelco system?",
        answer: "No, access to their API is not required. If you do have API access, we can submit information from the caller to your Amtelco system. You can even trigger MergeComm jobs from the AI agent.",
    },
    {
        question: "If I'm running Startel, do I need a license to the Startel CMC REST API to send messages from Relay Hawk's AI agents to my Startel system?",
        answer: "No, access to their API is not required.",
    },
    {
        question: "What other integrations, APIs, and tools can the AI agent use?",
        answer: "The AI agent can use any API or tool that you have access to. We will work with you to integrate the AI agent with your existing systems and your customers systems. This can be a differentiator for your business.",
    },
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
            They answer calls instantly, automate data collection, and integrate with Amtelco, Startel, and other tools so your team can use existing workflows.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            Your AI agent can be set up in under 15 minutes. It can handle more calls, reduce operational strain, integrate with your customer's systems, and enhance the caller experience. Request early access to get started.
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
                onSubmitAction={{
                    type: 'typeform',
                    config: {
                        url: 'https://8p9q4h565pw.typeform.com/to/Dsv0NCms',
                        paramMapping: {
                            firstName: 'firstname',
                            lastName: 'lastname',
                            email: 'email',
                            mobile: 'phone_number'
                        },
                        staticParams: {
                            completedform: 'true'
                        }
                    }
                }}
                submitButtonText={
                    <>
                        Request early access
                    </>
                }
                onFormSubmittedText="You will receive an email with more information."
                actionText="requesting access"
                showPrivacyPolicy={true}
                showTermsOfService={false}
                collectMobile={true}
            >
            </ContentGateForm>
        </div>
    )
}

export default function Page({}) {
    const pageTitle = "AI Agents Built for Answering Services"
    const description = `Sign up to get access to AI agents built for answering services.`
    const url = "https://www.relayhawk.com/ai"
    const hsFormId = "AIAnsweringServices"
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
        <FeatureGrid />
        <FAQ 
            title="Frequently Asked Questions" 
            faqs={faqs}
            className="mt-32px"
            // variant="dark"
        />
        <Footer isSimple={true} />
        </div>
        </>
    )
}