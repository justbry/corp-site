import Image from "next/image";
import React from "react";
import LoomEmbed from "@/components/LoomEmbed";


function AWSIntro(props) {
    console.log(props)
    return (
        <div className=" w-full items-center pb-32px flex">
            <div className="flex flex-col gap-16px items-center center align-middle">
                <LoomEmbed src="https://www.loom.com/embed/83cc14a472c04f12873c5619078d4343?sid=3a4c7570-23f7-4ef0-8014-3714447032ef&hide_title=true&hide_owner=true&hide_share=true&hideEmbedTopBar=true" />
                <div className=" prose">
                <p>Hi {props.user.firstName},</p>
                <p>Many companies without security engineers on staff have misconfigurations in their AWS accounts. We are offering a free AWS Security review for companies without an AWS security expert on staff. </p>
                <p>
                    Relay Hawk uses the <a className=" no-underline text-rh-blue-500" target="_blank" href="https://docs.aws.amazon.com/aws-managed-policy/latest/reference/SecurityAudit.html">SecurityAudit</a> policy created by AWS for conducting security reviews of AWS accounts. It does not grant us access to download your data like S3 objects. It can only access the metadata of your AWS account.
                </p>
                    <p>
                        After your account is reviewed, you will receive a report with security issues and recommendations. I look forward to helping you secure your AWS account.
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