import Head from 'next/head'
import Image from 'next/image'
import styles from '@/styles/Home.module.css'
import Box from "@mui/material/Box";
import NavBar from "@/components/navbar";
import {Button, Typography} from "@mui/material";
import {createTheme} from "@mui/material";
import Footer from "@/components/footer";
import BaseLayout from "@/components/BaseLayout";
import Hero from "@/components/Hero"
import CallToAction from "@/components/CallToAction";
import ValueProps from "@/components/ValueProps";
import Link from 'next/link';
import FeatureGrid from '@/components/FeatureGrid';
import FAQ from "@/components/FAQ";
import { DEFAULT_MEETING_LINK } from "@/constants/meetingLinks";

function CTAs() {
    return (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Box sx={{ padding: '5px' }}>
                <Button href={DEFAULT_MEETING_LINK} variant="outlined" size="large">Schedule a call</Button>
            </Box>
            <Box sx={{ padding: '5px' }}>
                <Button href="/secure-your-business" variant="contained" size="large">Request more information</Button>
            </Box>
        </Box>
    )
}

const faqs = [
    {
        question: "How long will it take me to implement an AI agent?",
        answer: "In under 15 minutes, you can configure your new AI agent and route live calls to it.",
    },
    {
        question: "Do I need to be experienced with AI to implement your AI agent?",
        answer: "No, you do not need to be experienced with AI to implement our AI agent. You can start with a pre-configured AI agent, and then customize it to your needs."
    },
    {
        question: "How does the pricing work?",
        answer: "Relay Hawk's pricing is usage based (per minute).",
    },
    {
        question: "Can I integrate this with my existing CCaaS platform or other tech stack?",
        answer: "Yes, we include integrations with popular platforms and we make it easy to integrate with your existing systems.",
    },
    {
        question: "What other integrations, APIs, and tools can the AI agent use?",
        answer: "The AI agent can use any API or tool you have access to. We will work with you to integrate the AI agent with your existing systems and your customer's systems.",
    },
    {
        question: "Does the AI agent support multiple languages?",
        answer: "Yes! The AI agent supports multiple languages, including English, Spanish, and French, with the ability to expand to additional languages as needed. This allows you to write the AI agent's instructions in English, and have it handle calls in other languages."
    },
    {
        question: "Can I bring my own carrier?",
        answer: "Yes, you can bring your own carrier. We support inbound and outbound routing via SIP.",
    },
];

// You could create a separate component file for this if you prefer
const AnnouncementBanner = ({ text, linkHref, linkText }) => (
  <div className="bg-rh-blue-900 text-white py-2 px-4 text-center">
    {text}
    {linkHref && (
      <Link href={linkHref} className="ml-2 font-bold underline hover:text-blue-200">
        {linkText || "Learn more"}
      </Link>
    )}
  </div>
);

export default function Home() {
    const title = "AI Agents Built for Call Centers and BPOs"
    const url = "https://www.relayhawk.com/"
    const description = "Keep Clients from Switching to AI-Powered Competitors. Offer your customers AI agents that integrate with your existing systems and seamlessly hand off calls to your human agents when needed."
    const image = "https://www.relayhawk.com/images/ai-agents-for-call-centers-and-bpos.png"

    return (
        <BaseLayout
            title={title}
            description={description}
            url={url}
            image={image}
            isLandingPage={false}
            // banner={
            //     <AnnouncementBanner 
            //         text="Looking for Relay Hawk's AI agents built for call centers and BPOs?"
            //         linkHref="/ai/call-centers"
            //         linkText="Click here"
            //     />
            // }
        >
            <Hero />
            {/* <CallToAction /> */}
            {/* <ValueProps /> */}
            <FeatureGrid 
          sectionTitle="How It Works"
          title="AI Voice Agents for Modern Call Centers"
          description="Our AI agents integrate seamlessly with your existing CCaaS platform to handle routine calls, collect data, and improve operational efficiency."
          features={[
            {
              number: '1',
              name: 'Intelligent Call Handling',
              description: 'Bring your own carrier and route inbound calls from various sources, including Local (10DLC), Toll-Free, SIP, and WebRTC, directly to your AI agent for instant handling.'
            },
            {
              number: '2',
              name: 'CCaaS Platform Integration',
              description: 'Seamlessly integrate with your existing call center software, CRMs, and ticketing systems to maintain workflow continuity and enhance data collection.'
            },
            {
              number: '3',
              name: 'Dynamic Agent Escalation',
              description: 'When necessary, calls are transferred to human agents with complete context preservation, ensuring a smooth transition and a great caller experience.'
            },
            {
              number: '4',
              name: 'Comprehensive Reporting',
              description: 'Access detailed analytics on call volume, resolution rates, and common inquiries to continuously optimize your call center operations and AI agent improvements.'
            },
          ]}
        />
        <FAQ 
            title="Frequently Asked Questions" 
            faqs={faqs}
            className="mt-32px"
            // variant="dark"
        />
        </BaseLayout>
    )
}

// export default function Home() {
//   return (
//     <>
//       <Head>
//         <title>Relay Hawk</title>
//           <link rel="canonical" href="https://www.relayhawk.com/" />
//           <meta name="viewport" content="width=device-width, initial-scale=1" />
//         {/*<meta name="description" content="Generated by create next app" />*/}
//         {/*<meta name="viewport" content="width=device-width, initial-scale=1" />*/}
//         {/*<link rel="icon" href="/favicon.ico" />*/}
//       </Head>
//       <div className="w-full">
//         <NavBar></NavBar>
//           <div>
//         <Box sx={{
//             padding: '3rem',
//         }}>
//             <div className="w-full md:max-w-screen-md mx-auto flex flex-wrap justify-center items-center text-center">
//                 <Box>
//                     <Image src="/security-for-your-it-infrastructure.png" alt="security for your it infrastructure" height="313" width="400"/>
//                 </Box>
//                 <Box sx={{ paddingTop: '30px' }}>
//                     <Typography variant="h1">Cybersecurity for your call center</Typography>
//                     <Typography variant="h2" sx={{ paddingTop:"2rem", paddingBottom: "2rem" }} >Reduce the risk of cybersecurity attacks on your business with Relay Hawk</Typography>
//                     <CTAs />
//                 </Box>
//             </div>
//             {/*</Box>*/}
//         </Box>
//           {/* Second Value Prop */}
//           <Box sx={{
//               display: 'flex',
//               padding: '5rem',
//               backgroundColor: '#f5f5f5',
//           }}>
//               <div className="w-full md:max-w-screen-md mx-auto flex flex-wrap justify-center items-center text-center">
//                   <Box>
//                       <Image src="/no-security-expertise-is-required.png" alt="No security expertise is required" height="313" width="400" style={{ paddingRight: '20px'}}/>
//                   </Box>
//                   <Box>
//                       <Typography variant="h1" >Balance security and exceptional customer experience</Typography>
//                       <Typography variant="h2" sx={{ paddingTop:"2rem", paddingBottom: "2rem" }} >Improve security without compromising your agents' ability to provide outstanding customer service</Typography>
//                       <CTAs />
//                   </Box>
//               </div>
//           </Box>
//           {/* Third Value Prop */}
//           <Box sx={{
//               display: 'flex',
//               padding: '5rem'
//           }}>
//               <div className="w-full md:max-w-screen-md mx-auto flex flex-wrap justify-center items-center text-center">
//               {/*<Box sx={{ maxWidth: '1200px', display: 'flex', margin: 'auto', flexWrap: 'wrap', textAlign: 'center', justifyContent: 'center' }}>*/}
//                   <Box>
//                       <Image src="/your-systems-are-continuously-monitored.png" alt="Your systems are continuously monitored" height="313" width="400"/>
//                   </Box>
//                   <Box>
//                       <Typography variant="h1" >Identify security vulnerabilities proactively</Typography>
//                       <Typography variant="h2" sx={{ paddingTop:"2rem", paddingBottom: "2rem" }} >Stay one step ahead of potential threats with continuous monitoring and proactive alerts</Typography>
//                       <CTAs />
//                   </Box>
//               </div>
//           </Box>
//           {/* Fourth Value Prop */}
//           <Box sx={{
//               display: 'flex',
//               padding: '5rem',
//               backgroundColor: '#f5f5f5'
//           }}>
//               <div className="w-full md:max-w-screen-md mx-auto flex flex-wrap justify-center items-center text-center">
//               {/*<Box sx={{ maxWidth: '1200px', display: 'flex', margin: 'auto', flexWrap: 'wrap', textAlign: 'center', justifyContent: 'center' }}>*/}
//                   <Box>
//                       <Image src="/collaborate-with-your-entire-team.png" alt="Collaborate with your entire team" height="313" width="400"/>
//                   </Box>
//                   <Box>
//                       <Typography variant="h1" >Built by an industry insider</Typography>
//                       <Typography variant="h2" sx={{ paddingTop:"2rem", paddingBottom: "2rem" }} >With firsthand experience in the call center industry, Relay Hawk's founder understands your unique needs</Typography>
//                       <CTAs />
//                   </Box>
//               </div>
//           </Box>
//           </div>
//           <Footer />
//       </div>
//     </>
//   )
// }
