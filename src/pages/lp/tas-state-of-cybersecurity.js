import Gate from "@/components/gate";
import * as React from "react";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Box from "@mui/material/Box";
import Footer from "@/components/footer";
import {useState, useEffect} from "react";
import Image from 'next/image';

function Finding({finding}) {
    return (
        <div className="flex flex-col gap-32px">
            <h2 className="text-3xl font-bold tracking-tight text-rh-blue-900 sm:text-3xl">{finding.title}</h2>
            <div className="flex flex-col gap-16px">
                {finding.content.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
            <Image
                src={`/images/2024-tas-state-of-cybersecurity/${finding.graphic}`}
                alt={finding.title}
                layout="responsive"
                width={700}
                height={400}
            />
        </div>
    )
}

const findings = [
    {
        "title": "80% of answering services list a ransomware attack as a top cybersecurity fear",
        "content": [
            "Answering services were asked to select their top two fears in cybersecurity and 35 or 44 of answering services listed ransomware as one of these fears. This is unsurprising as it is widely publicized on the news and has a direct financial impact on the bottom line of a business.",
            "\"62% of financially motivated incidents involved ransomware or extortion, with a median loss of $46,000 per breach.\" Verizon 2024 Data Breach Investigations Report",
            "The median loss is in line with what Relay Hawk has heard from other answering services who have experienced a ransomware attack. These costs include additional IT support and lost revenue from system downtime.",
            "Ransomware gangs do not care if you are big or small and 100% of answering service between one and 25 agents expressed that they had concerns that they could experience a cybersecurity attack."
        ],
        "graphic": "top-cybersecurity-fears.png"
    },
    {
        "title": "1 in 4 answering services experienced a cybersecurity incident in the past three years ",
        "content": [
            "One in four answering services experienced a cybersecurity incident in the past three years and one in ten experienced a cybersecurity incident in the past year.",
            "Note: For this report, an incident is defined as any event that jeopardizes the confidentiality, integrity, or availability of a business's information systems. This can be as small as a successful phishing attack where an employee provided the attacker with credentials. Or it can be as large as a ransomware attack",
            "Relay Hawk recommends answering services to prepare for an incident to build muscle memory among employees, ensuring a better response to incidents. These exercises also help identify gaps in processes and areas where additional investment in security measures is needed, strengthening the overall security posture.",
        ],
        "graphic": "1-in-4.png"
    },
    {
        "title": "The size of the answering service does not change the likelihood of a cybersecurity incident",
        "content": [
            "The results suggest there is no strong correlation between the size of the answering service and the frequency of cybersecurity incidents. While medium-size answering services (25 to 50 agents) show a slightly higher occurrence of incidents in recent years, the difference is not significant enough to establish a clear trend or correlation. ",
            "This lack of a strong correlation indicates that factors other than the size of the answering service might play a more critical role in determining the likelihood of experiencing a cybersecurity incident."
        ],
        "graphic": "size-does-not-change-likelihood.png"
    }
]

function StateOfCyberSecurityReport() {
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col items-center pb-128px">
                <div className="flex flex-col items-center py-[110px] md:py-[150px] bg-rh-blue-700 w-screen">
                    <div className="flex flex-col items-center max-w-screen-lg gap-16px">
                        <h1 className="text-4xl font-bold text-white sm:text-4xl text-center">ATSI + Relay Hawk</h1>
                        <h1 className="text-5xl font-bold text-white sm:text-5xl text-center">2024 TAS State of Cybersecurity</h1>
                    </div>
                </div>
                <div className="flex flex-col gap-64px max-w-screen-lg py-64px">
                    {findings.map((finding, index) => (
                        <Finding key={index} finding={finding} />
                    ))}
                </div>
                {/*<h2 className="text-2xl leading-8 text-rh-blue-800 text-center">Learn about an IP using Relay Hawk's IP address search tool.</h2>*/}
            </div>
        </div>
    )
}

export default function Page({}) {
    const pageName = "ATSI + Relay Hawk's TAS State of Cybersecurity"
    const pageTitle = pageName
    const description = `Download ${pageName} report.`
    const url = "https://www.relayhawk.com/lp/tas-state-of-cybersecurity"
    const hsFormId = "ReportTASStateOfCybersecurity"
    const imageURL = "https://www.relayhawk.com/images/tas-state-of-cybersecurity.png"
    const cta = "View the Report"

    const [formSubmitted, setFormSubmitted] = useState(false);

    useEffect(() => {
        const submissionState = localStorage.getItem(hsFormId);
        if (submissionState === 'true') {
            setFormSubmitted(true);
        }
    }, []);

    return (
        <>
            <Head
                description={description}
                title={pageTitle}
                url={url}
                imageURL={imageURL}
            />
            <div className="flex flex-col">
                <NavBar></NavBar>
                {formSubmitted ? (
                    <StateOfCyberSecurityReport />
                ) : (
                    <Gate
                        pageName={pageName}
                        description={description}
                        pageTitle={pageTitle}
                        url={url}
                        imageURL={imageURL}
                        hsFormId={hsFormId}
                        cta={cta}
                        setFormSubmitted={setFormSubmitted}
                    >
                        <span className="mb-16px block text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl">
                            Report
                        </span>
                        <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                            How does your answering service compare to other answering services?
                        </h1>
                        {/*<span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">*/}
                        {/*    On-Demand*/}
                        {/*</span>*/}
                        <h2 className="mt-16px mb-16px text-base text-rh-blue-900">
                            One in four answering services has been breached in the past three years. This report compares answering services against one another and also compares them by size in the industry.
                        </h2>
                    </Gate>
                )}
                {/*<Event pageName={pageName} hsFormId={hsFormId} cta={cta}>*/}
                {/*    {children}*/}
                {/*</Event>*/}
                <Footer />
            </div>
        </>

    )
}

// export default function Home() {
//     const pageName = "ATSI + Relay Hawk's TAS State of Cybersecurity"
//     const pageTitle = pageName
//     const description = `Download ${pageName} report.`
//     const url = "https://www.relayhawk.com/lp/tas-state-of-cybersecurity"
//     const hsFormId = "ReportTASStateOfCybersecurity"
//     const imageURL = "https://www.relayhawk.com/images/tas-state-of-cybersecurity.png"
//
//     return (
//         <>
//             <Head
//                 description={description}
//                 title={pageTitle}
//                 url={url}
//                 imageURL={imageURL}
//             />
//             <div>
//                 <NavBar></NavBar>
//                 <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',  }}>
//                     <div className="flex flex-col items-center pb-[110px] pt-32px md:pt-[150px] lg:pt-[180px] max-w-screen-lg gap-16px px-12px">
//                         <h1 className="text-3xl font-bold tracking-tight text-rh-blue-900 sm:text-3xl text-center">ATSI + Relay Hawk's</h1>
//                         <h1 className="text-5xl font-bold tracking-tight text-rh-blue-900 sm:text-5xl text-center">TAS State of Cybersecurity</h1>
//                         <h2 className="text-2xl leading-8 text-rh-blue-800 text-center"></h2>
//                     </div>
//                     {/*<ReadBlog />*/}
//                     {/*<BookMeeting />*/}
//                 </Box>
//                 <Footer />
//             </div>
//         </>
//     )
// }