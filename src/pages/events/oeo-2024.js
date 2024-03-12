import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from "react";
import Event from "@/pages/events/components/oeo-event";
import Head from "@/components/Head";

export default function Home() {
    const eventName = "OEO's Annual Meeting"
    const year = "2024"
    const pageTitle = `${year} ${eventName}`
    const description = `Learn how Relay Hawk is securing answering services at the ${year} ${eventName}.`
    const url = "https://www.relayhawk.com/events/oeo-2024"
    const imageURL = "https://www.relayhawk.com/images/oeo-association-annual-meeting.png"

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
        {/*    This is using a unique oeo-event component */}
          <Event
              eventName={eventName}
              year={year}
          />
          <Footer />
        </div>
    </>
  )
}
