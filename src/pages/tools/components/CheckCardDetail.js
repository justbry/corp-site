import React from "react";
import CheckCardDetailContent from "@/pages/tools/components/CheckCardDetailContent";
import checkConfig from "@/config/emailAuthenticationCheckConfig";
import StatusIcon from "@/pages/tools/components/StatusIcon";

const CheckCardDetail = ({
                        Button,
                        ResultObject,
                        CheckType,
                        BtnHref,
                    }) => {
    const anchorId = `check-card-${CheckType.toLowerCase()}`;

    // get the config for this check type and result
    let config;
    if (checkConfig[CheckType]) {
        // Check if checkConfig[CheckType][ResultObject.result] exists
        if (checkConfig[CheckType][ResultObject.result]) {
            config = checkConfig[CheckType][ResultObject.result];
        } else {
            config = {
                message: "",
                bgColorClass: "bg-rh-blue-700",
                icon: <StatusIcon Icon="spinner" />,
            }
            // Handle the case when ResultObject.result is not found in checkConfig[CheckType]
        }
    } else {
        config = {
            message: "",
            bgColorClass: "bg-rh-blue-700",
            icon: <StatusIcon Icon="spinner" />,
        }
    }

    return (
        <>
            {/* todo: figure out why shadow isn't working*/}
            <div id={anchorId} className="w-full overflow-hidden rounded-lg bg-rh-neutral-200 shadow-1 flex flex-row">
                <div className={`w-[250px] ${config.bgColorClass} justify-center items-center gap-2.5 inline-flex `}>
                    <div className="justify-center items-center gap-2.5 inline-flex">
                        <div className="justify-center items-center flex text-white h-[100px]">
                            {config.icon}
                        </div>
                    </div>
                </div>
                <div className="p-8 sm:p-9 md:p-7 xl:p-9">
                    <h3 className="text-xl font-semibold text-color-900">
                        {CheckType}
                    </h3>
                    <CheckCardDetailContent CheckType={CheckType} ResultObject={ResultObject} />
                    <div className="py-8px">

                        {Button && (
                            <a
                                href={BtnHref ? BtnHref : "#"}
                                target={BtnHref ? "_blank" : "_self"}
                                className="inline-block rounded-md border border-gray-3 text-base font-medium text-body-color transition hover:bg-rh-neutral-300 dark:border-dark-3 dark:text-dark-6
                                            px-2 py-2 // Base
                                            sm:px-4 sm:py-2  // Small screens (e.g., smartphones)
                                            lg:px-5 lg:py-3  // Large screens (e.g., laptops/desktops)
                                            "
                            >
                                {Button}
                            </a>
                        )}
                    </div>
                </div>
            </div>
            {/*  */}
        </>
    );
};

CheckCardDetail.defaultProps = {
    ResultObject: {
        "result": "pass",
        "source_ip": "1.2.3.4",
        "reason": null,
        "selector": "s1",
        "policy": "none",
    },
    CheckType: "",
};

export default CheckCardDetail;