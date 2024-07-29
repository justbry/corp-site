import Head from 'next/head'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from 'react';
import { useExitIntent } from 'use-exit-intent'
import {useRouter} from "next/router";


export default function LegalLayout({matterData, children}) {
    // exit intent detection handler
    const { registerHandler, unsubscribe } = useExitIntent()
    registerHandler({
        id: 'openModal',
        handler: () => handleOpen()
    })

    // exit intent modal
    const [open, setOpen] = React.useState(false);
    const handleOpen = () => setOpen(true);
    function handleClose() {
        setOpen(false);
        unsubscribe();
    }

    const { asPath, pathname }  = useRouter()

    return (
        <>
            <Head>
                <title>{matterData.title} | Relay Hawk</title>
                <link rel="canonical" href={`https://www.relayhawk.com${matterData.url}`} />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="stylesheet" href="https://use.typekit.net/zab2xie.css" />
                <meta name="title" property="og:title" content={matterData.title} />
                <meta name="description" property="og:description" content={matterData.description} />
                <meta name="url" property="og:url" content={`https://www.relayhawk.com${matterData.url}`} />
                <meta name="image" property="og:image" content={`https://www.relayhawk.com/images/${matterData.image}`} />
                <meta name="type" property="og:website" content="website" />

                {/* twitter information */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@relay_hawk" />
                <meta name="twitter:title" content={matterData.title} />
                <meta name="twitter:description" content={matterData.description} />
                <meta name="twitter:image" content={`https://www.relayhawk.com/images/${matterData.image}`} />
            </Head>
            <div className="w-full">
                <NavBar></NavBar>
                <div className="bg-rh-blue-500">
                    <div className="max-w-800px mx-auto text-center text-white text-5xl p-12">
                        {matterData.title}
                    </div>
                </div>
                <div className="max-w-[800px] mx-auto flex flex-col items-center pb-8px px-8px">
                    { children }
                </div>
                <Footer />
            </div>
        </>
    )
}