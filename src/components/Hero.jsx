import Image from 'next/image'

import Button from '@/components/ButtonTwo'
import { Container } from '@/components/Container'
import * as React from "react";
import { DEFAULT_MEETING_LINK } from '@/constants/meetingLinks';


export default function Hero() {
  return (
    <Container className="pb-16 pt-20 text-center lg:pt-32">
      <h1 className="mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-5xl">
        Keep Clients from Switching to AI-Powered Competitors
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
        Offer your customers AI agents that integrate with your existing systems and seamlessly hand off calls to your human agents when needed.
      </p>
      <div className="mt-10 flex justify-center gap-x-6">
        <Button href={DEFAULT_MEETING_LINK}>Meet with the founder</Button>
        <Button
          href="/ai/call-centers"
          variant="outline"
        >
          <span>Request more information</span>
        </Button>
      </div>
      <div className="mt-36 lg:mt-32">
        <p className="font-display text-base text-slate-900">
          Companies that trust Relay Hawk
        </p>
        <ul
          role="list"
          className="mt-8 flex items-center justify-center gap-x-8 sm:flex-col sm:gap-x-0 sm:gap-y-10 xl:flex-row xl:gap-x-12 xl:gap-y-0"
        >
            {/*<Image src="/images/customers/ambs.svg" alt="Ambs Call Center" layout="responsive" height={0} width={0}/>*/}
          {[
            [
              { name: 'Ambs Call Center', logo: "/images/customers/ambs.svg" },
              { name: 'Always Answer', logo: "/images/customers/alwaysanswer.webp" },
              { name: 'Speed E\'z', logo: "/images/customers/speed-ez.webp" },
            ],
            [
              // { name: 'Advantage TeleMessaging', logo: "/images/customers/atm.png" },
              // { name: 'ASuperior Call Center', logo: "/images/customers/ascc.webp" },
              // { name: 'MedConnectUSA', logo: "/images/customers/medconnect.png" },
            ],
          ].map((group, groupIndex) => (
            <li key={groupIndex}>
              <ul
                role="list"
                className="flex flex-col items-center gap-y-8 sm:flex-row sm:gap-x-12 sm:gap-y-0"
              >
                {group.map((company) => (
                  <li key={company.name} className="flex">
                    <Image src={company.logo} alt={company.name} height={0} width={100} unoptimized />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  )
}
