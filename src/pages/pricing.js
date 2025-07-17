import * as React from "react";
import { useState, useEffect } from "react";
import Head from "@/components/Head";
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import FAQ from "@/components/FAQ";
import {
  CheckIcon,
  PhoneIcon,
  BoltIcon,
  LinkIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';

const faqs = [
  {
    question: "How do Relay Hawk Credits work?",
    answer: "Relay Hawk Credits are prepaid units that give you flexible, cost-effective access to AI Voice Agents.\n\n" +
           "• 1 Relay Hawk Credit = 1 Basic AI Voice Agent minute\n" +
           "• You purchase credits upfront in bulk, benefiting from graduated pricing. The more you buy, the lower your per-credit cost.\n" +
           "• Credits never expire, so you can use them whenever you need without worrying about monthly resets\n" +
           "• As your AI agents handle calls, credits are automatically deducted from your credit balance\n" +
           "• Auto top-up ensures you never run out of credits",
  },
  {
    question: "What happens if I run out of credits?",
    answer: "You can enable auto top-up to prevent running out of credits. If you do run out, your AI agents will pause until you purchase more credits.",
  },
  {
    question: "How does auto top-up work?",
    answer: "The system monitors your credit balance in real-time.\n\n" +
           "• When your remaining credits drop below 10% of your last purchased package, an automatic top-up is triggered\n" +
           "• The system re-purchases the same credit package you last selected, ensuring uninterrupted service\n" +
           "• You can disable auto top-up at any time by emailing billing@relayhawk.com\n\n" +
           "Example:\n" +
           "If you purchased 50,000 credits, the system will automatically re-purchase 50,000 more credits when your balance falls below 5,000 credits (10%), unless auto top-up is disabled.",
  },
  {
    question: "How are AI Voice Agent minutes calculated?",
    answer: "We bill in full-minute increments, rounding up to the nearest minute.",
  },
  {
    question: "How long will it take me to implement an AI agent?",
    answer: "In under 15 minutes, you can integrate your Amtelco or Startel system with your new AI agent and route live calls to it.",
},
{
    question: "Do I need to be experienced with AI to implement your AI agent?",
    answer: "No, you do not need to be experienced with AI to implement our AI agent. Our web interface is easy to use, and we have an AI assistant that can configure your AI agents for you."
},
{
    question: "Can you import existing call scripts from Amtelco or Startel?",
    answer: "Yes, we can import existing call scripts from Amtelco or Startel.",
}, {
  question: "Can I integrate this with my existing answering service software?",
  answer: "Yes, we include integrations with popular platforms like Amtelco and Startel. Our platform makes it easy to integrate with your existing systems.",
},
{
  question: "If I'm running Amtelco, do I need a license to the Amtelco IS API to send messages from Relay Hawk's AI agents to my Amtelco system?",
  answer: "No, access to their API is not required. If you have API access, we can submit information from the caller to your Amtelco system. You can even trigger MergeComm jobs from the AI agent.",
},
{
  question: "If I'm running Startel, do I need a license to the Startel CMC REST API to send messages from Relay Hawk's AI agents to my Startel system?",
  answer: "No, access to their API is not required. If you have API access, we can submit information from the caller directly into an Intelliform.",
},
];

const includedFeatures = [
  "Unlimited Concurrent Calls",
  "Powered by LLMs",
  "Multi-Tenant Management",
  "Knowledge Base Documents",
  "Multilingual AI Agents",
  "Fallback to Live Agent",
  "TAS Platform Integrations",
  "SIP Bridge Support",
  "Administrative Web Interface",
];

const features = [
  {
    name: 'Never Miss a Call, Even During Peak Hours',
    description: 'AI agents instantly answer calls to eliminate long wait times and lost customers.',
    icon: PhoneIcon,
  },
  {
    name: 'AI-Native, Not a Legacy System',
    description: 'Built for AI-first operations—fast, scalable, and fully automated.',
    icon: BoltIcon,
  },
  {
    name: 'Seamless Integrations With Your Existing Systems',
    description: 'Works with Amtelco, Startel, and other industry-standard platforms.',
    icon: LinkIcon,
  },
  {
    name: 'Deploy AI Agents in Under 15 Minutes',
    description: 'Quick setup, instantly handle calls, and automate data collection.',
    icon: ClockIcon,
  },
];

const creditPurchaseLinks = {
  12500: 'https://buy.stripe.com/cN24iQ5flflce0UcNa',
  25000: 'https://buy.stripe.com/28o16EfTZ3Cue0UeVj',
  37500: 'https://buy.stripe.com/aEU8z64bhb4Wf4Y00q',
  50000: 'https://buy.stripe.com/8wMcPmgY30qi7CweVl',
  62500: 'https://buy.stripe.com/6oE9Da5fl6OG7CwdRi',
  75000: 'https://buy.stripe.com/dR616E2398WO9KE6oR',
  87500: 'https://buy.stripe.com/dR65mU8rx3Cu8GA4gK'
};

function CustomThumb({ percentage, credits, onMouseDown }) {
  const handleMouseDown = (e) => {
    // Stop event from bubbling to prevent double handling
    e.stopPropagation();
    
    // Find the range input
    const rangeInput = e.currentTarget.parentElement.querySelector('input[type="range"]');
    if (rangeInput) {
      console.log('Forwarding mousedown to range input');
      // Create and dispatch a new mouse event on the range input's thumb position
      const rect = rangeInput.getBoundingClientRect();
      const newEvent = new MouseEvent('mousedown', {
        clientX: rect.left + (rect.width * (percentage / 100)),
        clientY: e.clientY,
        bubbles: true
      });
      rangeInput.dispatchEvent(newEvent);
    }
  };

  return (
    <div 
      className="absolute top-1/2 -translate-y-1/2 z-30 cursor-grab active:cursor-grabbing"
      style={{ 
        left: `${percentage}%`,
        transform: 'translate(-50%, -50%)'
      }}
      onMouseDown={handleMouseDown}
    >
      <div className="w-14 h-14 rounded-full bg-rh-blue-900 flex items-center justify-center gap-1">
        <svg className="w-4 h-4 text-white pointer-events-none" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <svg className="w-4 h-4 text-white pointer-events-none" viewBox="0 0 24 24" fill="none">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function PricingSlider() {
  const [credits, setCredits] = useState(12500);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = React.useRef(null);
  const [finalPrice, setFinalPrice] = useState(4999);
  const [cpm, setCpm] = useState(0.40);
  const [discount, setDiscount] = useState(0);

  // Calculate values
  const minCredits = 12500;
  const maxCredits = 150000;
  const stepSize = 12500;
  const percentage = ((credits - minCredits) / (maxCredits - minCredits)) * 100;

  useEffect(() => {
    let price = 0;
    let discountPercent = 0;

    if (credits >= 100000) {
      price = 0; // This will trigger "Let's Chat" display
      discountPercent = 20;
    } else if (credits <= 25000) {
      price = credits * 0.40;
      discountPercent = 0;
    } else if (credits <= 50000) {
      const basePrice = 25000 * 0.40;
      const extraCredits = credits - 25000;
      const extraPrice = extraCredits * 0.36;
      price = basePrice + extraPrice;
      discountPercent = 10;
    } else {
      const basePrice = 25000 * 0.40;
      const secondTierPrice = 25000 * 0.36;
      const extraCredits = credits - 50000;
      const extraPrice = extraCredits * 0.28;
      price = basePrice + secondTierPrice + extraPrice;
      discountPercent = 20;
    }

    setFinalPrice(Math.round(price));
    setCpm(price / credits);
    setDiscount(discountPercent);
  }, [credits]);

  const handleDemoClick = () => {
    window.location.href = "https://meetings.hubspot.com/justin-massey/demo-15-minute";
  };

  const calculateCreditsFromPosition = (clientX) => {
    const rect = sliderRef.current.getBoundingClientRect();
    const position = (clientX - rect.left) / rect.width;
    const rawCredits = minCredits + (maxCredits - minCredits) * position;
    const roundedCredits = Math.round(rawCredits / stepSize) * stepSize;
    return Math.min(Math.max(roundedCredits, minCredits), maxCredits);
  };

  const handleStart = (e) => {
    setIsDragging(true);
    const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    const newCredits = calculateCreditsFromPosition(clientX);
    setCredits(newCredits);
  };

  const handleMove = (e) => {
    if (!isDragging) return;
    const clientX = e.type.includes('mouse') ? e.clientX : e.touches[0].clientX;
    const newCredits = calculateCreditsFromPosition(clientX);
    setCredits(newCredits);
  };

  const handleEnd = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMove);
      window.addEventListener('mouseup', handleEnd);
      window.addEventListener('touchmove', handleMove);
      window.addEventListener('touchend', handleEnd);
      return () => {
        window.removeEventListener('mousemove', handleMove);
        window.removeEventListener('mouseup', handleEnd);
        window.removeEventListener('touchmove', handleMove);
        window.removeEventListener('touchend', handleEnd);
      };
    }
  }, [isDragging]);

  const getCtaButton = () => {
    const buttonStyle = "w-full rounded-md bg-rh-blue-800 px-32px py-16px text-xl text-white shadow-[inset_0_1px_0_rgba(61,245,113,0.6),0_2px_3px_hsla(0,0%,0%,0.6)] hover:bg-rh-blue-700";

    if (credits >= 100000) {
      return (
        <button 
          onClick={handleDemoClick}
          className={buttonStyle}
        >
          Book a Meeting With the Founder
        </button>
      );
    }
    
    return (
      <a 
        href={creditPurchaseLinks[credits]}
        className={buttonStyle + ' inline-block text-center'}
      >
        Buy Credits Now
      </a>
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-32px py-32px bg-white rounded-lg shadow-lg">
      <div className="space-y-24px">
        <h3 className="text-2xl font-semibold text-rh-blue-900 text-center mb-32px">
          How many Relay Hawk Credits would you like to purchase?
        </h3>
        
        <div className="relative">
          <div 
            ref={sliderRef}
            className="relative w-full h-2 rounded-lg cursor-pointer bg-rh-neutral-300"
            onMouseDown={handleStart}
            onTouchStart={handleStart}
          >
            {/* Progress bar */}
            <div 
              className="absolute left-0 top-0 h-full rounded-lg bg-gradient-to-r from-rh-blue-300 to-rh-blue-900"
              style={{ width: `${percentage}%` }}
            />

            {/* Custom thumb */}
            <div 
              className="absolute top-1/2 -translate-y-1/2 z-30 cursor-grab active:cursor-grabbing touch-none"
              style={{ 
                left: `${percentage}%`,
                transform: 'translate(-50%, -50%)'
              }}
              onMouseDown={handleStart}
              onTouchStart={handleStart}
            >
              <div className="w-12 h-12 rounded-full bg-rh-blue-900 flex items-center justify-center gap-1">
                <svg className="w-4 h-4 text-white pointer-events-none" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <svg className="w-4 h-4 text-white pointer-events-none" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-16px text-rh-blue-900">
          <div>
            <p className="text-sm">Relay Hawk Credits</p>
            <p className="text-2xl font-bold">{credits.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm">Basic AI Voice Agent Minutes</p>
            <p className="text-2xl font-bold">{credits.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm">Cost per Credit</p>
            <p className="text-2xl font-bold">
              {credits >= 100000 ? "$?.??" : `$${cpm.toFixed(3)}`}
            </p>
          </div>
          <div>
            <p className="text-sm">Volume Discount Benefit</p>
            <p className="text-2xl font-bold">
              {credits >= 100000 ? "?" : 
               credits <= 25000 ? "None Applied" : 
               "Graduated Pricing Applied"}
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-4xl font-bold text-rh-blue-900 mb-24px">
            {credits >= 100000 ? "Let's Chat" : `$${finalPrice.toLocaleString()}`}
          </p>
          {getCtaButton()}
          <p className={`mt-8px text-sm text-rh-neutral-700 ${credits >= 100000 ? 'invisible' : 'visible'}`}>
            Not ready to buy?{' '}
            <a 
              href="https://meetings.hubspot.com/justin-massey/demo-15-minute"
              className="text-rh-blue-900 hover:text-rh-blue-700 underline"
            >
              Book a demo
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const pageTitle = "Pricing | Relay Hawk";
  const description = "Programmable AI Voice Agents with flexible pricing that scales with you.";
  const url = "https://www.relayhawk.com/pricing";
  const imageURL = "https://www.relayhawk.com/images/pricing.png";

  return (
    <>
      <Head
        description={description}
        title={pageTitle}
        url={url}
        imageURL={imageURL}
      />
      <div className="flex flex-col min-h-screen">
        <NavBar />
        
        {/* Hero Section */}
        <div className="bg-white py-64px">
          <div className="mx-auto max-w-7xl px-24px text-center">
            <h1 className="mb-16px text-4xl font-bold tracking-tight text-rh-blue-900 sm:text-5xl">
              Programmable AI Voice Agents,<br />
              Pricing That Scales With You
            </h1>
            <p className="text-xl text-rh-neutral-700">
              Your Credits Never Expire—Use Them When You Need Them
            </p>
          </div>
        </div>

        {/* Pricing Slider */}
        <div className="pb-64px">
          <PricingSlider />
        </div>

        {/* Included Features */}
        <div className="bg-rh-blue-900 py-128px">
          <div className="mx-auto max-w-7xl px-24px">
            <h2 className="text-3xl font-bold text-white text-center mb-64px ">
              Everything You Need to Get Started
            </h2>
            <div className="grid grid-cols-1 gap-16px sm:grid-cols-2 lg:grid-cols-3">
              {includedFeatures.map((feature) => (
                <div key={feature} className="flex items-center gap-8px">
                  <CheckIcon className="h-5 w-5 text-rh-green-300" />
                  <span className="text-white">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-rh-neutral-100 py-128px">
          <div className="mx-auto max-w-7xl px-24px">
          <h2 className="text-3xl font-bold text-rh-blue-900 text-center mb-64px ">
              Why Relay Hawk's AI Voice Agents?
            </h2>
            <div className="grid grid-cols-1 gap-32px md:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.name} className="flex gap-16px">
                  <feature.icon className="h-8 w-8 text-rh-blue-500" />
                  <div>
                    <h3 className="text-xl font-semibold text-rh-blue-900">{feature.name}</h3>
                    <p className="mt-8px text-rh-neutral-700">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <FAQ 
          title="Frequently Asked Questions" 
          faqs={faqs}
          // className="bg-white"
          variant="dark"
        />

        <Footer />
      </div>
    </>
  );
}
