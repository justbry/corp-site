import Webinar from "@/pages/webinars/components/webinar";
import * as React from "react";

export default function Page({}) {
    const webinarName = "How to Build an AI-Powered Phone Bot - A Hands-on Webinar"
    const pageTitle = webinarName
    const description = `Sign up to learn how to build an AI-Powered phone bot.`
    const url = "https://www.relayhawk.com/webinars/how-to-build-an-ai-powered-phone-bot"
<<<<<<< HEAD
    // const vimeoUrl = "https://vimeo.com/933433636/7edbce650d"
=======
    const vimeoUrl = "https://vimeo.com/1024118464"
>>>>>>> 5d94f6a (updating webinars)
    const hsFormId = "WebinarHowToBuildAnAiPoweredPhoneBot"
    const imageURL = "https://www.relayhawk.com/images/how-to-build-an-ai-powered-phone-bot.png"
    return (
        <Webinar
            webinarName={webinarName}
            description={description}
            pageTitle={pageTitle}
            url={url}
            imageURL={imageURL}
            hsFormId={hsFormId}
<<<<<<< HEAD
            isFutureEvent={true}
            eventDate="Oct 28, 2024, at 2 PM ET"
=======
            isFutureEvent={false}
            vimeoUrl={vimeoUrl}
>>>>>>> 5d94f6a (updating webinars)

            // vimeoUrl={vimeoUrl}
        >
            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                Webinar
            </span>
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                How to Build an AI-Powered Phone Bot
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
<<<<<<< HEAD
                Oct 28, 2024, at 2 PM ET
=======
                On Demand
>>>>>>> 5d94f6a (updating webinars)
            </span>
            <p className="mb-16px text-base text-rh-blue-900">
            Is your business ready to leverage AI-powered phone bots?
            In this webinar, we’ll show you how to build a low-code AI bot that answers calls, collects caller information, provides helpful responses, sends data to an API, and transfers callers – all using Twilio and OpenAI. 
            </p>
            <p className="mb-16px text-base text-rh-blue-900">
            We will end the webinar with a discussion about the implications of privacy and cybersecurity.
            </p>

        </Webinar>
    )
}