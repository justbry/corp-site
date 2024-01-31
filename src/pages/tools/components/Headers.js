import * as React from "react";
import {useState} from "react";


const Headers = ({ headers }) => {
    const [active, setActive] = useState(false);

    const handleToggle = () => {
        event.preventDefault();
        setActive(!active);
    };

    let headersString = "";
    for (const item of headers) {
        headersString += `${item.name}: ${item.value}\n`;
    }

    return (
        <div className="mb-10 rounded-lg bg-white px-7 py-6 shadow-[0px_4px_18px_0px_rgba(0,0,0,0.07)] dark:bg-dark-2 md:px-10 md:py-8">
            <button
                className={`faq-btn flex w-full items-center justify-between text-left`}
                onClick={() => handleToggle()}
            >
                <h4 className="mr-2 text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl lg:text-xl">
                    Email Headers
                </h4>
                <span className="icon inline-flex h-8 w-full max-w-[32px] items-center justify-center rounded-full border-2 border-primary text-lg font-semibold text-primary">
          {active ? "-" : "+"}
        </span>
            </button>

            <div className={`${active ? "block" : "hidden"}`} style={{ whiteSpace: 'pre-line' }}>
                <p className="text-relaxed pt-6 text-base text-body-color dark:text-dark-6">
                    {headersString}
                </p>
            </div>
        </div>
    );
};

Headers.defaultProps = {
    headers: [],
}

export default Headers;