import React from "react";
import {Container} from "@/components/aws-lead-magnet/Container";

export default function ValueProps() {
    return (
        <Container>
        <div className=" flex flex-col justify-start items-start gap-6 w-[100%] p-6 box-border grow">
            <p className="  border-[#393f49ff] text-2xl  leading-[125%]  font-objektiv mk1  font-[500]">
                Relay Hawk can help you...
            </p>
            <div className=" flex flex-col justify-center items-start gap-4 md:gap-32px w-[100%] box-border">
                <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border ">
                    <img
                        src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A296?alt=media&token=b483c637-46b9-4ca7-b321-1ebd535533ea"
                        alt="Not Found"
                        className=" w-48px md:w-64px h-[100%]"
                    />
                    <p className="  border-[#393f49ff] text-base md:text-2xl  leading-[150%]  font-objektiv mk1  font-[400]">
                        Protect your company from ransomware
                    </p>
                </div>
                <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                    <img
                        src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A301?alt=media&token=95cac9c1-62c9-4146-b712-b10f5f09da62"
                        alt="Not Found"
                        className=" w-48px md:w-64px h-[100%]"
                    />
                    <p className="  border-[#393f49ff] text-base md:text-2xl  leading-[150%]  font-objektiv mk1  font-[400]">
                        Secure your AWS infrastructure
                    </p>
                </div>
                <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                    <img
                        src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A310?alt=media&token=1b2ad903-0099-4de5-b332-a24357c16b37"
                        alt="Not Found"
                        className=" w-48px md:w-64px h-[100%]"
                    />
                    <p className="  border-[#393f49ff] text-base md:text-2xl  leading-[150%]  font-objektiv mk1  font-[400]">
                        Meet SOC2 Type II and ISO 27001 requirements
                    </p>
                </div>
            </div>
        </div>
            </Container>
    )
}