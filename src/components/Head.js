import * as React from "react";
import Head from 'next/head';

export default function rhHead({title, url, imageURL, description}){
    return (
        <Head>
            <title>{title} | Relay Hawk</title>
            <link rel="canonical" href={url} />
            <meta name="title" property="og:title" content={title} />
            <meta name="description" property="og:description" content={description} />
            <meta name="url" property="og:url" content={url} />
            <meta name="image" property="og:image" content={imageURL} />
            <meta name="type" property="og:website" content="website" />

            {/* twitter information */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@relay_hawk" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={imageURL} />
        </Head>
    )
}