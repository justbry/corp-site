import WebinarForm from "@/components/forms/WebinarForm";
import CourseForm from "@/components/forms/CourseForm";
import Webinar from "@/pages/webinars/components/webinar";
import * as React from "react";
import TwoColumns from "@/components/landing-pages/two-columns";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import SectionSocialProof from "@/components/SectionSocialProof";

function LeftColumn() {
    return (
        <div>
            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                Course
            </span>
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                Build an AI Phone Bot for Your TAS
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
                Starts on December 2nd, 2024
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Do you want to retain clients with cost-effective automation, integrate with APIs like Microsoft and Google Calendar, and augment repetitive tasks by agents? We will cover this and more in our course.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            You will learn how to use LLMs like OpenAI, Text-to-Speeh tools like ElevenLabs,  Spech-to-Text tools like Deepgram, and communication platform visual editors like Twilio Studio. 
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            By the end of the course, you will have a phone bot that can answer calls, collect information, and send the data to Amtelco, Startel, and other APIs.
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
            <NavBar></NavBar>
        <TwoColumns leftColumn={<LeftColumn />} rightColumn={<CourseForm hsFormId={hsFormId} />} />
        <SectionSocialProof />
        <Footer />
        </div>
        </>
    )
}