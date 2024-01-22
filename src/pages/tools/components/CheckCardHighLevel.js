import React, { useEffect } from "react";
import checkConfig from "@/config/emailAuthenticationCheckConfig";
import StatusIcon from "@/pages/tools/components/StatusIcon";

const CheckCardHighLevel = ({
                        Button,
                        Status,
                        CheckType,
                        EmailPrefix,
                    }) => {
    const anchorId = `check-card-${CheckType.toLowerCase()}`;

    let config;
    if (checkConfig[CheckType]) {
        if (checkConfig[CheckType][Status]) {
            config = checkConfig[CheckType][Status];
        } else {
            config = {
                message: "",
                bgColorClass: "bg-rh-blue-700",
                icon: <StatusIcon Icon="spinner" />,
            }
        }
    } else {
        config = {
            message: "",
            bgColorClass: "bg-rh-blue-700",
            icon: <StatusIcon Icon="spinner" />,
        }
    }

    const handleButtonClick = () => {
        const targetElement = document.getElementById(anchorId);
        if (targetElement) {
            const offset = 80; // Adjust for the height of your sticky navigation bar

            // Scroll to the target element with an offset
            window.scrollTo({
                top: targetElement.offsetTop - offset,
                behavior: 'smooth', // Optional: Add smooth scrolling effect
            });
        }
    };


    return (
        <>
            <div className="overflow-hidden rounded-lg bg-rh-neutral-200 shadow-1">
                <div className={`w-full h-[250px] ${config.bgColorClass} justify-center items-center gap-2.5 inline-flex`} >
                    <div className="justify-center items-center gap-2.5 inline-flex">
                        <div className="justify-center items-center flex text-rh-green-100 h-[100px]">
                            {config.icon}
                        </div>
                    </div>
                </div>
                <div className="p-8 text-center sm:p-9 md:p-7 xl:p-9">
                    <h3 className="text-xl font-semibold">
                        {CheckType}
                    </h3>
                    <p className="mb-7 text-base leading-relaxed text-body-color dark:text-dark-6">
                        {config.message}
                    </p>

                    {Button && (
                        <button
                            className="inline-block rounded-md border border-gray-3 px-7 py-2 text-base font-medium text-body-color transition hover:bg-rh-neutral-300 dark:border-dark-3 dark:text-dark-6 anchor-link"
                            onClick={handleButtonClick}
                        >
                            {Button}
                        </button>
                    )}
                </div>
            </div>
            {/*  */}
        </>
    );
};

CheckCardHighLevel.defaultProps = {
    CheckType: "",
}

export default CheckCardHighLevel;