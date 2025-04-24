import * as React from "react";
import TwoColumns from "@/components/landing-pages/two-columns";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import FAQ from "@/components/FAQ";
import ContentGateForm from "@/components/forms/ContentGateForm";
import FeatureGrid from '@/components/FeatureGrid';

const faqs = [
    {
        question: "How long will it take me to implement an AI agent?",
        answer: "In under 15 minutes, you can integrate your Amtelco or Startel system with your new AI agent and route live calls to it.",
    },
    {
        question: "Do I need to be experienced with AI to implement your AI agent?",
        answer: "No, you do not need to be experienced with AI to implement our AI agent. Our web interface is easy to use, and we have an AI assistant that can configure your AI agents for you."
    },
    {
        question: "Can you import existing call scripts from Amtelco or Startel?",
        answer: "Yes, we can import existing call scripts from Amtelco or Startel.",
    },
    {
        question: "How does the pricing work?",
        answer: "Relay Hawk will work with you to determine what pricing model works best for your business. Please sign up for early access, and we will discuss your needs.",
    },
    {
        question: "Can I integrate this with my existing CCaaS platform or other tech stack?",
        answer: "Yes, we include integrations with popular platforms like Amtelco and Startel. Our platform makes it easy to integrate with your existing systems.",
    },
    {
        question: "What other integrations, APIs, and tools can the AI agent use?",
        answer: "The AI agent can use any API or tool you have access to. We will work with you to integrate the AI agent with your existing systems and your customer's systems. This can be a differentiator for your business.",
    },
    {
        question: "Does the AI agent support multiple languages?",
        answer: "Yes! The AI agent supports multiple languages, including English, Spanish, and French, with the ability to expand to additional languages as needed. This allows you to write the AI agent's instructions in English, and have it handle calls in other languages."
    },
    {
        question: "Can I bring my own carrier?",
        answer: "Yes, you can bring your own carrier. We support inbound and outbound routing via SIP.",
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
            AI Agents Built for Call Centers
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Do you want to stay competitive, keep clients from switching to AI-powered competitors, and handle call surges without overstaffing? Our AI agents help you scale efficiently.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            They answer calls instantly, automate data collection, and integrate with your existing CCaaS platform, CRMs, and other tools, so your team can use existing workflows.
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
                title="Request more information"
                hsFormId={hsFormId}
                onSubmitAction={{
                    type: 'display_text',
                    config: {
                        text: 'Thank you for your interest! We will contact you with more information about our AI agents for call centers.'
                    }
                }}
                submitButtonText={
                    <>
                        Request more information
                    </>
                }
                onFormSubmittedText="A new tab will open with a calendar booking link."
                actionText="requesting more information"
                showPrivacyPolicy={true}
                showTermsOfService={false}
                collectMobile={true}
                showBookMeeting={false}
            >
            </ContentGateForm>
        </div>
    )
}

export default function Page({}) {
    const pageTitle = "AI Agents Built for Call Centers"
    const description = `Request early access to AI agents built for call centers.`
    const url = "https://www.relayhawk.com/ai/call-centers"
    const hsFormId = "AICallCentersDemo"
    const imageURL = "https://www.relayhawk.com/images/ai-agents-for-call-centers.png"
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
        <FeatureGrid 
          sectionTitle="How It Works"
          title="AI Voice Agents for Modern Call Centers"
          description="Our AI agents integrate seamlessly with your existing CCaaS platform to handle routine calls, collect data, and improve operational efficiency."
          features={[
            {
              number: '1',
              name: 'Intelligent Call Handling',
              description: 'Bring your own carrier and route inbound calls from various sources, including Local (10DLC), Toll-Free, SIP, and WebRTC, directly to your AI agent for instant handling.'
            },
            {
              number: '2',
              name: 'CCaaS Platform Integration',
              description: 'Seamlessly integrate with your existing call center software, CRMs, and ticketing systems to maintain workflow continuity and enhance data collection.'
            },
            {
              number: '3',
              name: 'Dynamic Agent Escalation',
              description: 'When necessary, calls are transferred to human agents with complete context preservation, ensuring a smooth transition and a great caller experience.'
            },
            {
              number: '4',
              name: 'Comprehensive Reporting',
              description: 'Access detailed analytics on call volume, resolution rates, and common inquiries to continuously optimize your call center operations and AI agent improvements.'
            },
          ]}
        />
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