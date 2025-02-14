import React from 'react';

export default function BentoGrid() {
  return (
    <div className="bg-rh-blue-900 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <h2 className="text-base/7 font-semibold text-rh-blue-300">How It Works</h2>
        <p className="mt-2 max-w-lg text-pretty text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Seamless Integration for Your TAS
        </p>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-6 lg:grid-rows-2">
          {/* Call Routing */}
          <div className="relative lg:col-span-3">
            <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-rh-blue-800 ring-1 ring-white/25 max-lg:rounded-t-[2rem] lg:rounded-tl-[2rem]">
              <img
                alt="Call routing visualization"
                src="/images/ai-answering/call-routing.png"
                className="h-80 object-cover object-left"
              />
              <div className="p-10 pt-4">
                <h3 className="text-sm/4 font-semibold text-rh-neutral-300">1. Call Routing</h3>
                <p className="mt-2 text-lg font-medium tracking-tight text-white">Multiple Input Channels</p>
                <p className="mt-2 max-w-lg text-sm/6 text-rh-neutral-300">
                  Route calls from local numbers, toll-free numbers, SIP trunks, and WebRTC directly to your AI agent.
                </p>
              </div>
            </div>
          </div>

          {/* AI Processing */}
          <div className="relative lg:col-span-3">
            <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-rh-blue-800 ring-1 ring-white/25 lg:rounded-tr-[2rem]">
              <img
                alt="AI agent processing"
                src="/images/ai-answering/ai-processing.png"
                className="h-80 object-cover object-left lg:object-right"
              />
              <div className="p-10 pt-4">
                <h3 className="text-sm/4 font-semibold text-rh-neutral-300">2. AI Processing</h3>
                <p className="mt-2 text-lg font-medium tracking-tight text-white">Intelligent Call Handling</p>
                <p className="mt-2 max-w-lg text-sm/6 text-rh-neutral-300">
                  AI determines call purpose, gathers information, validates inputs, and handles common requests automatically.
                </p>
              </div>
            </div>
          </div>

          {/* Integrations */}
          <div className="relative lg:col-span-2">
            <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-rh-blue-800 ring-1 ring-white/25 lg:rounded-bl-[2rem]">
              <img
                alt="System integrations"
                src="/images/ai-answering/integrations.png"
                className="h-80 object-cover"
              />
              <div className="p-10 pt-4">
                <h3 className="text-sm/4 font-semibold text-rh-neutral-300">3. Integrations</h3>
                <p className="mt-2 text-lg font-medium tracking-tight text-white">Connect Your Customer's Software</p>
                <p className="mt-2 max-w-lg text-sm/6 text-rh-neutral-300">
                  Integrate with CRMs, ticketing systems, and other business tools.
                </p>
              </div>
            </div>
          </div>

          {/* Human Handoff */}
          <div className="relative lg:col-span-2">
            <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-rh-blue-800 ring-1 ring-white/25">
              <img
                alt="Human handoff process"
                src="/images/ai-answering/human-handoff.png"
                className="h-80 object-cover object-left"
              />
              <div className="p-10 pt-4">
                <h3 className="text-sm/4 font-semibold text-rh-neutral-300">4. Human Handoff</h3>
                <p className="mt-2 text-lg font-medium tracking-tight text-white">Seamless Transfer</p>
                <p className="mt-2 max-w-lg text-sm/6 text-rh-neutral-300">
                  When needed, calls transfer to Amtelco/Startel with all context preserved.
                </p>
              </div>
            </div>
          </div>

          {/* Data Updates */}
          <div className="relative lg:col-span-2">
            <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-rh-blue-800 ring-1 ring-white/25 max-lg:rounded-b-[2rem] lg:rounded-br-[2rem]">
              <img
                alt="Data transmission"
                src="/images/ai-answering/data-transmission.png"
                className="h-80 object-cover"
              />
              <div className="p-10 pt-4">
                <h3 className="text-sm/4 font-semibold text-rh-neutral-300">5. Data Updates</h3>
                <p className="mt-2 text-lg font-medium tracking-tight text-white">Automatic Syncing</p>
                <p className="mt-2 max-w-lg text-sm/6 text-rh-neutral-300">
                  Send call summaries and updates to all connected systems automatically.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 