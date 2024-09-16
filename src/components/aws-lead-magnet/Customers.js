import Image from "next/image";
import React from "react";
import {Container} from "@/components/aws-lead-magnet/Container";

export default function Customers () {
    return (
        <Container className=" flex flex-col px-32px gap-32px lg:gap-64px lg:min-h-[400px] justify-center">
            <div className=" text-2xl font-bold text-center text-rh-blue-800 ">Current Customers</div>
            <div className=" flex flex-row flex-wrap gap-32px justify-center align-center">
                <div className=" flex grow justify-center align-center">
                    <Image src="/images/customers/ambs.svg" width="250" height="70"/>
                </div>
                <div className=" flex grow justify-center align-center">
                    <Image src="/images/customers/atm.png" width="200" height="105"/>
                </div>
                <div className=" flex grow justify-center align-center">
                    <Image src="/images/customers/ascc.webp" width="270" height="67"/>
                </div>
            </div>
        </Container>
    )
}