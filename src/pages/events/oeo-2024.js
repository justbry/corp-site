import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from "react";
import Event from "@/pages/events/components/event";
import Head from "@/components/Head";

export default function Home() {
    const eventName = "OEO"
    const year = "2024"
    const pageTitle = "Onvisource Equipment Owners Association Conference 2024"
    const description = `Learn how Relay Hawk is securing answering services at the ${year} ${eventName} conference.`
    const url = "https://www.relayhawk.com/events/oeo-2024"
    // todo: add image
    // todo: look into auto image generation
    const imageURL = "https://www.relayhawk.com/images/how-your-answering-service-can-secure-shared-email-accounts.png"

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
        {/*  Contact section */}
          <Event
              eventName={eventName}
              year={year}
          />
          <Footer />
        </div>
    </>
  )
}
