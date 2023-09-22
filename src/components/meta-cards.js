import * as React from "react";


export default function MetaCards(props) {
    return (
        <React.Fragment>
            <meta name="title" property="og:title" content={props.title} />
            <meta name="description" property="og:description" content={props.description} />
            <meta name="url" property="og:url" content={props.url} />
            {/* todo: image*/}
            <meta name="image" property="og:image" content={props.image} />
            <meta name="type" property="og:website" content="website" />

            {/* twitter information */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@relay_hawk" />
            <meta name="twitter:title" content={props.title} />
            <meta name="twitter:description" content={props.description} />
            <meta name="twitter:image" content={props.image} />
        </React.Fragment>
    )
}