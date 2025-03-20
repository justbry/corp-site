import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from 'react';
import MetaCards from "@/components/meta-cards";
import Head from 'next/head'

export default function BaseLayout({ 
    title, 
    description, 
    url, 
    image, 
    children, 
    isLandingPage = false,
    banner = null
}) {
    return (
        <>
         <Head>
             <title>{title} | Relay Hawk</title>
             <link rel="canonical" href={`${url}`}/>
             <meta name="viewport" content="width=device-width, initial-scale=1"/>
             <link rel="stylesheet" href="https://use.typekit.net/zab2xie.css"/>
             <MetaCards
                 title={title}
                 description={description}
                 url={url}
                 image={image}
             />
         </Head>
        <div className="flex flex-col w-full h-full">
            {banner}
            <NavBar isLandingPage={isLandingPage} />
            <div className="grow">
                {children}
            </div>
            <Footer/>
        </div>
        </>
    );
}