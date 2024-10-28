import Webinar from "@/pages/webinars/components/webinar";
import * as React from "react";

export default function Page({}) {
    const webinarName = "How to Integrate Amtelco and Startel with an AI Phone Bot"
    const pageTitle = webinarName
    const description = `Sign up to learn how to build an AI-Powered phone bot.`
    const url = "https://www.relayhawk.com/webinars/how-to-integrate-amtelco-and-startel-with-an-ai-bot"
    // const vimeoUrl = "https://vimeo.com/933433636/7edbce650d"
    const hsFormId = "WebinarHoToIntegrateAmtelcoAndStartelWithAnAIPhoneBot"
    const imageURL = "https://www.relayhawk.com/images/how-to-integrate-amtelco-and-startel-with-an-ai-bot.png"
    return (
        <Webinar
            webinarName={webinarName}
            description={description}
            pageTitle={pageTitle}
            url={url}
            imageURL={imageURL}
            hsFormId={hsFormId}
            isFutureEvent={true}
            eventDate="Nov 18, 2024, at 2 PM ET"
        >
            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                Webinar
            </span>
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                How to Integrate Amtelco and Startel with an AI Phone Bot
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
                Nov 18, 2024, at 2 PM ET
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Join us for a hands-on webinar where we’ll walk through integrating AI-powered bots with Amtelco and Startel using Twilio and OpenAI. See how the bot can take inbound calls, capture information, route calls, and send relevant data to Amtelco and Startel in real-time.
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            We’ll also explore challenges we encountered during development, share insights on feature requests, and discuss the impact this technology can have on your business operations. ​​We will end the webinar with a discussion about privacy and cybersecurity implications.
            </p>

        </Webinar>
    )
}