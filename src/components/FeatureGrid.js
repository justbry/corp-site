import React from 'react'

// Default features moved outside of component so they can be overridden
const defaultFeatures = [
  {
    number: '1',
    name: 'Call Routing to AI Agent',
    description:
      'Seamlessly route inbound calls from various sources, including Local (10DLC), Toll-Free, SIP, and WebRTC, directly to your AI agent for instant handling.'
  },
  {
    number: '2',
    name: 'AI Agent Handles the Call',
    description:
      'AI gathers information, validates inputs, and integrates with your customer\'s systems (e.g. CRMs, ticketing systems, etc.) to log data and automate workflows.',
  },
  {
    number: '3',
    name: 'Seamless Human Handoff',
    description:
      'When needed, calls are forwarded to Amtelco/Startel with all context preserved. Human agents can see all AI-collected data, including CRM and ticketing system updates, ensuring a smooth transition.',
  },
  {
    number: '4',
    name: 'Post-Call Message Transmission',
    description:
      'After the call ends, structured data is automatically sent to email, Startel/Amtelco APIs, and any of your customer\'s systems (e.g. CRMs, ticketing systems, etc.) for easy retrieval and follow-up.',
  },
]

export default function FeatureGrid({
  features = defaultFeatures,
  sectionTitle = "How It Works",
  title = "Seamless Integration for Your Answering Service",
  description = "Our AI agents integrate with your TAS platform to handle calls, gather information, and use existing dispatch scripts to route messages to the right people."
}) {
  return (
    <div className="bg-rh-blue-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base/7 font-semibold text-rh-blue-300">{sectionTitle}</h2>
          <p className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-balance">
            {title}
          </p>
          <p className="mt-6 text-lg/8 text-rh-neutral-300">
            {description}
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-2 lg:gap-y-16">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-8">
                <dt className="text-base/7 font-semibold text-white">
                  <div className="absolute left-0 top-0 flex size-6 items-center justify-center">
                    <span className="text-xl font-semibold text-white">{feature.number}</span>
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-2 text-base/7 text-rh-neutral-300">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
} 