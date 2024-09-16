import Image from "next/image";
import React from "react";


function AWSIntro(props) {
    return (
        <div className=" w-full items-center pb-32px flex">
            <div className="flex flex-col gap-16px items-center center align-middle">
                <Image src="/images/img.png" width="400" height="67"/>
                <div className=" prose">
                <p>Hi {props.name},</p>  {/* `name` is passed as a prop from the variables in the yaml file */}
                <p>After reviewing hundreds of AWS accounts, I realized that many of them had gaping holes. I founded
                    Relay Hawk to make the hackers life more difficult.</p>
                <p>
                    One of the most important steps to secure your environment is to ensure that you only expose the
                    systems to the Internet that are intended to be open.
                </p>
                {/*<p>*/}
                {/*    This setup process to grant Relay Hawk read-only access should only take you a few minutes. If you have any questions throughout this process, don’t hesitate to reach out to me at justin@relayhawk.com.*/}
                {/*</p>*/}
                <div className=" flex flex-row items-left w-full">
                    <div className="relative mt-0 mr-4 h-[60px] w-[60px] rounded-full">
                        <img
                            src="/images/justin-square.png"
                            alt="avatar"
                            className="h-full w-full rounded-full object-cover object-center mt-0"
                        />
                        {/*<span*/}
                        {/*    className="absolute -right-0.5 -top-0.5 block h-[14px] w-[14px] rounded-full border-[2.3px] border-white bg-[#219653] dark:border-dark"></span>*/}
                    </div>
                    <div className=" flex flex-col prose ">
                    <span>
                        Justin Massey, Founder
                      </span>
                        <span>Relay Hawk</span>
                    </div>
                </div>
            </div>
            </div>
            {/*<div className=" flex items-center w-full justify-center">*/}
            {/*    <Image src="/images/img.png" width="500" height="67"/>*/}
            {/*</div>*/}
        </div>
    );
}

export default AWSIntro