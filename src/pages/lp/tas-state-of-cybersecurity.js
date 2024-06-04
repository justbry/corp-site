import Gate from "@/components/gate";
import * as React from "react";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Box from "@mui/material/Box";
import Footer from "@/components/footer";
import {useState, useEffect, Fragment} from "react";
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
                className="rounded"
            />
            <CTA display={finding.cta} />
        </div>
    )
}

const findings = [
    {
        "title": "80% of answering services list a ransomware attack as a top cybersecurity fear",
        "content": [
            "Answering services were asked to select their top two fears in cybersecurity, and 35 of 44 of them listed ransomware as one of these fears. This fear is unsurprising as it is widely publicized on the news and has a direct financial impact on a business's bottom line.",
            "Verizon 2024 Data Breach Investigations Report said, \"62% of financially motivated incidents involved ransomware or extortion, with a median loss of $46,000 per breach.\" Relay Hawk talks to answering services after they are breached and the median loss reported by Verizon aligns with Relay Hawk’s conversations with the victims. These costs include cybersecurity incident responders, additional IT support, and lost revenue from system downtime."
        ],
        "graphic": "top-security-fears.png",
        "cta": true
    },
    {
        "title": "1 in 4 answering services experienced a cybersecurity incident in the past three years",
        "content": [
            "One in four answering services experienced a cybersecurity incident in the past three years, and one in ten have experienced a cybersecurity incident in the past year.",
            "The survey defined an incident as any event jeopardizing a business's information systems' confidentiality, integrity, or availability. These events range from a successful phishing attack in which an employee provided the attacker credentials to a successful ransomware attack.",
            "Relay Hawk recommends that answering services be prepared for an incident. One way to do this is to perform attack simulations and security workshops to build muscle memory among employees, ensuring a better response to incidents. These exercises also help identify gaps in processes and areas where additional investment in security measures is needed, strengthening the overall security posture."
        ],
        "graphic": "1-in-4.png",
        "cta": false
    },
    {
        "title": "The size of the answering service does not change the likelihood of a cybersecurity incident",
        "content": [
            "The results suggest that there is no strong correlation between the size of the answering service and the frequency of cybersecurity incidents.",
            "While medium-size answering services (25 to 50 agents) show a slightly higher occurrence of incidents in recent years, the difference is not significant enough to establish a clear trend or correlation. Factors other than the size of the answering service likely play a more critical role in determining the likelihood of experiencing a cybersecurity incident.",
            "\"Implementing robust cybersecurity and comprehensive compliance programs like HIPAA, ISO 27001, or SOC 2 will reduce the likelihood of a cybersecurity incident and improve customer trust,\" says Rob Van Buskirk, co-founder of VanRein Compliance."
        ],
        "graphic": "likelihood-of-an-incident.png",
        "cta": false
    },
    {
        "title": "63% of answering services budget for cybersecurity",
        "content": [
            "63% of answering services are budgeting for cybersecurity, with larger services prioritizing it in their budget.",
            "Cybercriminals do not discriminate based on answering service size and are targeting companies with sensitive information. Regardless of size, all services handle sensitive customer data, including patient information and call recordings for hospices and hospitals.",
            "Investing in cybersecurity is essential for protecting customer data and ensuring business continuity. Answering services operate 24/7. Any downtime due to a cyberattack means lost revenue and customer frustration. A cybersecurity breach can severely disrupt operations and prevent the answering service from answering calls.",
            "Given that the size of the answering service does not influence the likelihood of a cybersecurity attack, all answering services should carefully consider their cybersecurity budget."
        ],
        "graphic": "budget.png",
        "cta": true
    },
    {
        "title": "51% of answering services train employees on phishing awareness",
        "content": [
            "More than half of the answering services train employees on phishing awareness. Educating employees on phishing tactics and techniques is important, as most cybersecurity breaches involve employees. Of the answering services training their employees, more than half do so every month.",
            "Verizon’s Data Breach Investigation Report says, \"68% of breaches involved a non-malicious human element, like a person falling victim to a social engineering attack or making an error.\" The report also states, \"The median time to click on a malicious link after the email is opened is 21 seconds and then only another 28 seconds for the person caught in the phishing scheme to enter their data. This leads to an alarming finding: The median time for users to fall for phishing emails is less than 60 seconds.",
            "Implementing phishing simulation testing is a contested topic within the cybersecurity community. Some argue it can create a culture of fear and mistrust among employees, potentially decreasing morale and productivity. Others argue it is essential for identifying vulnerabilities and improving overall security awareness.",
            "Relay Hawk recommends that you conduct phishing awareness training and prioritize money spent on email security tools. If your business performs phishing simulation testing, do not punish your employees for failing a simulation. Instead, use the opportunity to work on your cybersecurity response procedures and determine why the phishing attempt successfully bypassed your email security tools.",
        ],
        "graphic": "phishing.png",
        "cta": false
    },
    {
        "title": "50% of answering services require MFA to connect to the TAS platform",
        "content": [
            "If an attacker can compromise a user's credentials through a phishing attack or other means, they will use these credentials to authenticate to any system they have access to (e.g. email, VPN, RDP). The attacker can authenticate with the compromised credentials if the authentication process does not require Multi-Factor Authentication (MFA).",
            "Enabling MFA on your email is only the first step. Every system that has access to sensitive information should require MFA.",
            "Every entry point into your network or TAS platform exposes your business to risk. Every business needs a website, and almost every answering service has a customer portal. Each of these are entry points for attackers.",
            "Your answering service also has operators, supervisors, and an administration team. How do these employees connect to your TAS platform to take calls? Does this authentication require MFA?",
            "Your answering service also has IT administrators, whether employees or third parties. How do these administrators connect? Do they manage your firewall without connecting to your VPN? Do these systems require MFA to authenticate?",
            "Companies traditionally granted employees access to IT infrastructure with a VPN, but the transition from network-based to browser-based applications is changing the identity and access management landscape. Companies are now adopting a zero-trust security architecture, which allows businesses to manage access to their applications without needing VPNs while still authenticating users and devices.",
            "All systems should support the user authenticating with their Identity Provider (IdP). For example, if you use Microsoft 365, every system your employees authenticate to should support authenticating with their Microsoft 365 credentials. This includes your TAS platform.",
            "Answering service customers such as hospitals are beginning to require their vendors (e.g. answering services) to allow the hospital employees to authenticate with their Microsoft 365 credentials. This requires TAS platforms to add support for these authentication methods."
        ],
        "graphic": "mfa.png",
        "cta": false
    },
    {
        "title": "48% of answering services have at least one employee using a personal device",
        "content": [
            "Providing employees with company-issued devices adds hardware, shipping, and maintenance costs. However, employees supplying their own devices adds unmeasurable costs, such as exposing the business to cybersecurity risks.",
            "Remote monitoring and management (RMM) software can fully manage devices. RMM software allows businesses to ensure that the computers have installed the latest updates, that antivirus is active, and that other computer policies are configured.",
            "Some answering services do not provide their employees with a device but instead provide a remote desktop interface for employees to authenticate from their personal computers. The answering services assume they are secure because they can manage the remote desktop servers and keep this system up to date.",
            "However, the employee's laptop is a weak link in this chain, and if an attacker has compromised the personal computer, the attacker can monitor the agent’s activity, such as the keystrokes they use to authenticate to the remote desktop service.",
            "Companies that do not issue employee laptops should consider changing this policy or implementing RMM software on the employee’s personal device, which raises ethical and legal questions about whether a company should be able to monitor an employee’s personal device."
        ],
        "graphic": "byod.png",
        "cta": false
    },
    {
        "title": "37% of answering services utilize cloud platforms for hosting IT infrastructure",
        "content": [
            "37% of answering services utilize cloud platforms for hosting IT infrastructure. Cloud platforms include Amazon Web Services (AWS), Microsoft Azure Cloud Services, and Google Cloud Platform and does not refer to the standard office applications like Microsoft 365 or Gmail.",
            "Cloud administrators manage cloud environments differently than traditional IT environments, requiring specialized expertise in securing the cloud.",
            "For instance, complex Identity and Access Management (IAM) systems in the cloud need careful handling to avoid granting too much access. Cloud storage systems, such as AWS S3, can inadvertently expose files to the internet with a simple setting change, unlike traditional network-attached storage (NAS).",
            "The growing importance of cloud security is evident as Fortune Business valued the cloud security market at $33.13 billion in 2022, and they expect it to grow to $106.02 billion by 2029, at a CAGR of 18.1%. Source: https://www.fortunebusinessinsights.com/cloud-security-market-102427",
            "Answering services should provide continuing education for their IT staff, use cybersecurity products designed for the cloud, and consider contracting with a trusted cloud cybersecurity expert."
        ],
        "graphic": "cloud.png",
        "cta": true
    },
    {
        "title": "52% of answering services have received a security questionnaire from a customer or sales prospect in the last 12 months",
        "content": [
            "52% of answering services have received a security questionnaire from a customer or sales prospect in the last 12 months, and 100% of answering services with 50 agents or more have received at least one security questionnaire in the past 12 months.",
            "Relay Hawk expects this number to increase because many recent breaches were attributed to a third-party vendor compromise. Consequently, companies require their vendors to prove they are implementing security best practices.",
            "Verizon's Data Breach and Investigation Report highlights this trend by stating, \"At the very least, organizations should hold their software vendors accountable for the security outcomes of their product, even if there is no regulatory pressure on those vendors to do better.\""
        ],
        "graphic": "security-questionnaire.png",
        "cta": false
    },
    {
        "title": "36% of answering services have cyber insurance policies under $500,000",
        "content": [
            "The survey results highlight that cyber insurance policies correlate to the answering service size. However, company size does not significantly impact the cost of a breach of the answering service. Therefore, if a breach occurs at an answering service with a low policy limit, their policy may not cover the total cost of the incident.",
            "As previously mentioned, the median incident costs $46,000. Suppose an answering service needs to prove to its customers whether the threat actor accessed Personally Identifiable Information (PII). In that case, the incident response (IR) cost can escalate well above this median number.",
            "Relay Hawk expects more answering service customers to start requiring higher policy limits. Additionally, Relay Hawk anticipates that insurance providers will need more proof that the insured has implemented security best practices before processing a cyber insurance claim."
        ],
        "graphic": "cyber-insurance-policies.png",
        "cta": false
    },
]

function CTA({display}) {
    if (display) {
        return (
            <div>
                <div className="mx-auto py-32px sm:py-64px">
                    <div className="bg-rh-blue-700 lg:flex lg:items-center lg:justify-between rounded px-24px py-24px">
                        <h2 className="text-2xl font-bold tracking-tight text-rh-neutral-200 sm:text-3xl">
                            Ready to secure your TAS?
                            <br />
                            Book a meeting today.
                        </h2>
                        <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
                            <a
                                href="https://hubs.ly/Q02ztgYt0"
                                className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-rh-blue-700 shadow-sm hover:bg-rh-blue-100 hover:text-rh-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-600"
                            >
                                Book a meeting
                            </a>
                            {/*<a href="#" className="text-sm font-semibold leading-6 text-rh-neutral-900">*/}
                            {/*    Learn more <span aria-hidden="true">→</span>*/}
                            {/*</a>*/}
                        </div>
                    </div>
                </div>
            </div>
        )
    } else {
        return (
            <Fragment />
        )
    }
}

function StateOfCyberSecurityReport() {
    return (
        <div className="flex flex-col justify-center items-center">
            <div className="flex flex-col items-center pb-64px">
                <div className="flex flex-col items-center py-[110px] md:py-[150px] bg-rh-blue-700 w-screen">
                    <div className="flex flex-col items-center max-w-screen-lg gap-16px">
                        <h1 className="text-4xl font-bold text-white sm:text-4xl text-center">ATSI + Relay Hawk</h1>
                        <h1 className="text-5xl font-bold text-white sm:text-5xl text-center">2024 TAS State of Cybersecurity</h1>
                    </div>
                </div>
                <div className="flex flex-col gap-64px max-w-screen-lg py-64px px-16px">
                    <div className="flex flex-col gap-16px">
                        <p>
                            Securing an answering service, meeting compliance frameworks, and satisfying customer requirements is challenging but necessary in today’s business environment. Hackers often target companies to cause maximum damage, hoping to extort ransom payments to restore systems or prevent the release of compromised information.
                        </p>
                        <p>
                            The Association of Teleservice International (ATSI) and Relay Hawk surveyed 44 answering services to understand how cybersecurity impacts their businesses and the technical controls they implement.
                        </p>
                        <p>
                            Our findings highlight that while most answering services prioritize security and meet customer requirements, their security posture can be improved to reduce the likelihood of successful cybersecurity attacks. Additionally, answering service customers are increasingly asking questions about cybersecurity, and we anticipate more answering service customers to submit cybersecurity questionnaires and greater scrutiny of the answering service’s responses.
                        </p>
                        <p>
                            In this report, we will often reference the Verizon Data Breach Investigations Report (DBIR), a highly respected source in the industry that provides insights into cybersecurity trends and threats.
                        </p>
                        <p>
                            Here are the 10 key findings from our report.
                        </p>
                    </div>
                    {findings.map((finding, index) => (
                        <Finding key={index} finding={finding} />
                    ))}
                    <div className="flex flex-col gap-16px">
                        <h2 className="text-3xl font-bold tracking-tight text-rh-blue-900 sm:text-3xl">Conclusion</h2>
                        <p>
                            In conclusion, the cybersecurity landscape for answering services is evolving, with increasing demands for security measures from customers and regulatory bodies (e.g. HIPAA, SOC2 Type II). Our findings highlight that while most answering services prioritize security and meet customer requirements, answering services can improve their security posture to reduce the likelihood of successful cybersecurity attacks.
                        </p>
                        <p>
                            Moving forward, answering services must prioritize the implementation of new security technologies and create a security-conscious culture. Regular training, proactive risk assessments, and adherence to industry standards will be vital in mitigating potential threats.
                        </p>
                    </div>
                    <CTA display={true} />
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
                            ATSI + Relay Hawk
                        </span>
                        <h1 className="mb-2 text-3xl font-bold !leading-[1.208] text-rh-blue-900 sm:text-4xl lg:text-[42px] xl:text-5xl ">
                            2024 TAS State of Cybersecurity Report
                        </h1>
                        {/*<span className="mb-32px block text-base font-semibold text-rh-blue-900 sm:text-md md:text-lg">*/}
                        {/*    On-Demand*/}
                        {/*</span>*/}
                        <h2 className="mt-16px mb-16px text-base text-rh-blue-900">
                            ATSI and Relay Hawk surveyed answering services to understand how cybersecurity impacts their businesses and the technical controls they implement. Download the report to see 10 findings from this survey.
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