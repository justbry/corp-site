import React from "react";

const CheckCardHighLevel = ({
                        Button,
                        Status,
                        CheckType,
                        titleHref,
                        btnHref,
                    }) => {
    return (
        <>
            {/* todo: figure out why shadow isn't working*/}
            <div className="w-full overflow-hidden rounded-lg bg-rh-neutral-200 shadow-1 flex flex-row">
                <div className="w-[250px] bg-green-700 justify-center items-center gap-2.5 inline-flex ">
                    <div className="bg-green-700 justify-center items-center gap-2.5 inline-flex">
                        <div className="justify-center items-center flex text-white h-[100px]">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-[100px] h-[100px]">
                                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
                            </svg>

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