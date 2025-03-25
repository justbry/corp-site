import Webinar from "@/pages/webinars/components/webinar";
import * as React from "react";

export default function Page({}) {
    const webinarName = "Simple Ways for Answering Services to Improve AI Responses"
    const pageTitle = webinarName
    const description = `Learn how to improve your AI responses with Relay Hawk's on-demand webinar.`
    const url = "https://www.relayhawk.com/webinars/simple-ways-for-answering-services-to-improve-ai-responses"
    const vimeoUrl = "https://vimeo.com/1069197743"
    const hsFormId = "WebinarSimpleWaysForAnsweringServicesToImproveAIResponses"
    const imageURL = "https://www.relayhawk.com/images/webinar-simple-ways-for-answering-services-to-improve-ai-responses-on-demand.png"
    return (
        <Webinar
            webinarName={webinarName}
            description={description}
            pageTitle={pageTitle}
            url={url}
            imageURL={imageURL}
            hsFormId={hsFormId}
            isFutureEvent={false}
            vimeoUrl={vimeoUrl}
        >
            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                Webinar
            </span>
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                Simple Ways for Answering Services to Improve AI Responses
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
                On-Demand
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Do you feel your ChatGPT responses could be more accurate or effective?
            Join our webinar to discover simple yet powerful ways to enhance the performance of Large Language Models (LLMs) like ChatGPT, Claude, and Gemini for your answering service. 
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            We'll conclude with a live demo showcasing custom ChatGPT bots used weekly by Justin, the founder of Relay Hawk, to save hours of time. All webinar participants will receive these custom bots and templates for free.
            </p>

        </Webinar>
    )
}