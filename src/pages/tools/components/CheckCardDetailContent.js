import React from "react";

const CheckCardDetailContent = ({ CheckType, ResultObject }) => {
    let content = null; // Initialize content as null
    const pClass = "text-base leading-relaxed text-neutral-600 dark:text-dark-6"

    // Check the CheckType and set content accordingly
    if (CheckType === "SPF") {
        content = (
            <>
                <p className={pClass}>
                    Result: {ResultObject.result}
                </p>
                <p className={pClass}>
                    IP Address: {ResultObject.source_ip}
                </p>
            </>
        );
    } else if (CheckType === "DKIM") {
        content = (
            <>
                <p className={pClass}>
                Result: {ResultObject.result}
            </p>
                <p className={pClass}>
                    Selector: {ResultObject.selector}
                </p>
            </>
        );
    } else if (CheckType === "DMARC") {
        content = (
            <>
                <p className={pClass}>
                Result: {ResultObject.result}
            </p>
                {ResultObject.policy && ( // Check if ResultObject.policy exists
                    <p className={pClass}>
                        Policy: {ResultObject.policy}
                    </p>
                )}
            </>
        );
    }

    return (
        <div className="check-card-detailed-content">
            {content} {/* Render the content based on CheckType */}
        </div>
    );
}

export default CheckCardDetailContent;