import React from "react";
import StatusIcon from "@/pages/tools/components/StatusIcon";

const CheckCardHighLevel = ({
                        Button,
                        Status,
                        CheckType,
                        titleHref,
                        btnHref,
                    }) => {
    const bgColorClass = Status === "fail" ? "bg-rh-red-700" : "bg-rh-green-700";

    return (
        <>
            {/* todo: figure out why shadow isn't working*/}
            <div className="w-full overflow-hidden rounded-lg bg-rh-neutral-200 shadow-1 flex flex-row">
                <div className={`w-[250px] ${bgColorClass} justify-center items-center gap-2.5 inline-flex `}>
                    <div className="justify-center items-center gap-2.5 inline-flex">
                        <div className="justify-center items-center flex text-white h-[100px]">
                            <StatusIcon Status={Status} />

                        </div>
                    </div>
                </div>
                <div className="p-8 sm:p-9 md:p-7 xl:p-9">
                    <h3 className="text-xl font-semibold">
                        {CheckType}
                    </h3>
                    <p className="mb-7 text-base leading-relaxed text-body-color dark:text-dark-6">
                        Your email {Status}ed the {CheckType} checks.
                    </p>

                    {Button && (
                        <a
                            href={btnHref ? btnHref : "#"}
                            className="inline-block rounded-full border border-gray-3 px-7 py-2 text-base font-medium text-body-color transition hover:border-primary hover:bg-primary hover:text-white dark:border-dark-3 dark:text-dark-6"
                        >
                            {Button}
                        </a>
                    )}
                </div>
            </div>
            {/*  */}
        </>
    );
};

export default CheckCardHighLevel;