import React from "react";
import clsx from 'clsx'

export default function Button({ className, children, onClick, type = "button" }){
    return (
        <button type={type} onClick={onClick}
            className={clsx('rounded-md bg-rh-blue-500 w-[100%] px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500', className)}>
            {children}
        </button>
    )
}