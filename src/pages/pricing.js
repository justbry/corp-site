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
    question: "How does auto top-up work?",
    answer: "When your credit balance falls below 10% of your last purchase, we'll automatically purchase new credits at your configured amount to ensure uninterrupted service.",
  },
  {
    question: "Do my Relay Hawk Credits expire?",
    answer: "No, your Relay Hawk Credits never expire. You can use them at any time.",
  },
  {
    question: "How does per-minute billing work?",
    answer: "One Relay Hawk Credit equals one minute of AI agent time. We only bill for the actual time your AI agent spends on calls.",
  },
  {
    question: "Can I change my credit purchase amount?",
    answer: "Yes, you can adjust your credit purchase amount at any time through your dashboard.",
  },
  {
    question: "What happens if I run out of credits?",
    answer: "You can enable auto top-up to prevent running out of credits. If you do run out, your AI agents will pause until you purchase more credits.",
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

function PricingSlider() {
  const [credits, setCredits] = useState(12500);
  const [finalPrice, setFinalPrice] = useState(4999);
  const [cpm, setCpm] = useState(0.40);
  const [discount, setDiscount] = useState(0);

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
      price = credits * 0.36;
      discountPercent = 10;
    } else {
      const basePrice = 50000 * 0.36;
      const extraCredits = credits - 50000;
      const extraPrice = extraCredits * 0.32;
      price = basePrice + extraPrice;
      discountPercent = 20;
    }

    setFinalPrice(Math.round(price));
    setCpm(price / credits);
    setDiscount(discountPercent);
  }, [credits]);

  const handleDemoClick = () => {
    window.location.href = "https://meetings.hubspot.com/justin-massey/demo-15-minute";
  };

  const handleChatClick = () => {
    window.location.href = "https://meetings.hubspot.com/justin-massey/relay-hawk-intro";
  };

  const getCtaButton = () => {
    const buttonStyle = "w-full rounded-md bg-rh-blue-800 px-32px py-16px text-xl text-white shadow-[inset_0_1px_0_rgba(61,245,113,0.6),0_2px_3px_hsla(0,0%,0%,0.6)] hover:bg-rh-blue-700";

    if (credits >= 100000) {
      return (
        <button 
          onClick={handleDemoClick}
          className={buttonStyle}
        >
          Book a Demo
        </button>
      );
    }
    return (
      <button className={buttonStyle}>
        Buy Credits Now
      </button>
    );
  };

  // Calculate percentage for gradient
  const percentage = ((credits - 12500) / (150000 - 12500)) * 100;

  return (
    <div className="w-full max-w-3xl mx-auto px-24px py-32px bg-white rounded-lg shadow-lg">
      <div className="space-y-24px">
        <h3 className="text-2xl font-semibold text-rh-blue-900 text-center mb-32px">
          How many Relay Hawk Credits would you like to purchase?
        </h3>
        
        <div className="relative">
          <input
            type="range"
            min="12500"
            max="150000"
            step="12500"
            value={credits}
            onChange={(e) => setCredits(Number(e.target.value))}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer relative z-10 bg-none"
            style={{
              '--pricing-slider-value': `${percentage}%`,
              background: `linear-gradient(to right, 
                #71B5F4 0%, 
                #04122F var(--pricing-slider-value), 
                #CFD9E3 var(--pricing-slider-value), 
                #CFD9E3 100%)`
            }}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-16px text-rh-blue-900">
          <div>
            <p className="text-sm">Relay Hawk Credits</p>
            <p className="text-2xl font-bold">{credits.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm">AI Voice Agent Minutes</p>
            <p className="text-2xl font-bold">{credits.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-sm">Cost per Minute</p>
            <p className="text-2xl font-bold">
              {credits >= 100000 ? "$?.??" : `$${cpm.toFixed(2)}`}
            </p>
          </div>
          <div>
            <p className="text-sm">Discount Applied</p>
            <p className="text-2xl font-bold">
              {credits >= 100000 ? "?" : discount}%
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-4xl font-bold text-rh-blue-900 mb-24px">
            {credits >= 100000 ? "Let's Chat" : `$${finalPrice.toLocaleString()}`}
          </p>
          {getCtaButton()}
          <p className="mt-8px text-sm text-rh-neutral-700">📌 Credits Never Expire</p>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  const pageTitle = "Pricing | Relay Hawk";
  const description = "Powerful AI Voice Agents with flexible pricing that scales with you.";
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
              Powerful AI Voice Agents, Flexible Pricing That Scales With You
            </h1>
            <p className="text-xl text-rh-neutral-700">
              No hidden fees—only pay for the Relay Hawk Credits you use.
            </p>
          </div>
        </div>

        {/* Pricing Slider */}
        <div className="pb-64px">
          <PricingSlider />
        </div>

        {/* Included Features */}
        <div className="bg-rh-blue-900 py-64px">
          <div className="mx-auto max-w-7xl px-24px">
            <h2 className="text-3xl font-bold text-white text-center mb-32px ">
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
        <div className="bg-rh-neutral-100 py-64px">
          <div className="mx-auto max-w-7xl px-24px">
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
