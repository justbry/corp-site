// import React from "react";

import React from "react";


function AWSIntro(props) {
    return (
        <div className=" flex flex-col gap-8px">
            <p>Hi {props.name},</p>  {/* `name` is passed as a prop from the variables in the yaml file */}
            <p>I have reviewed hundreds of AWS accounts. Many of them do not have the basics covered.</p>
            <p>I look forward to working with you.</p>
            <p></p>
            <div className=" flex flex-row items-center">
            <div className="relative mr-4 h-[60px] w-[60px] rounded-full">
                <img
                    src="/images/justin-square.png"
                    alt="avatar"
                    className="h-full w-full rounded-full object-cover object-center"
                />
                {/*<span*/}
                {/*    className="absolute -right-0.5 -top-0.5 block h-[14px] w-[14px] rounded-full border-[2.3px] border-white bg-[#219653] dark:border-dark"></span>*/}
            </div>
                <div className=" flex flex-col ">
            <span>
                Justin Massey, Founder
              </span>
                    <span>Relay Hawk</span>

                    </div>
            </div>
        </div>
    );
}

export default AWSIntro