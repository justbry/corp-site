import Webinar from "@/pages/webinars/components/webinar";
import * as React from "react";

export default function Page({}) {
    const webinarName = "Ransomware Preparedness for Amtelco Customers"
    const pageTitle = `${webinarName}`
    const description = `Watch Relay Hawk's {webinarName} webinar.`
    const url = "https://www.relayhawk.com/webinars/ransomware-preparedness-for-amtelco-customers"
    const vimeoUrl = "https://vimeo.com/933433636/7edbce650d"
    // const hsFormId = "WebinarRansomwareAmtelcoOnDemand"
    const hsFormId = "TestForm"
    // todo: update image URL
    const imageURL = "https://www.relayhawk.com/images/naeo-annual-conference.png"
    return (
        <Webinar
            webinarName={webinarName}
            description={description}
            title={pageTitle}
            url={url}
            imageURL={imageURL}
            hsFormId={hsFormId}
            vimeoUrl={vimeoUrl}
        >
            <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                Webinar
            </span>
            <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                How will your TAS respond to a ransomware attack?
            </h1>
            <span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">
                On-Demand
            </span>
            <h2 className="mb-16px text-base text-rh-blue-900">
                Learn how a TAS running Amtelco should respond to ransomware attacks with our upcoming webinar. We'll cover practical steps to prepare before an attack happens, how to spot an attack as it starts, and what to do if your answering service is targeted.
            </h2>
            <span className="mb-32px block text-base text-rh-blue-900">
                Can't attend the webinar? Register and we will send you the recording.
            </span>

        </Webinar>
    )
}