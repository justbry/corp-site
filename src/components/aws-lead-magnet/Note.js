import React from "react";

export default function Note(props){
    return (
        <div className="notes flex flex-row items-start p-16px w-full gap-16px bg-rh-neutral-200 rounded-md self-stretch">
            {props.note}
        </div>
    )
}