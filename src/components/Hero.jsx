import Image from 'next/image'

import Button from '@/components/ButtonTwo'
import { Container } from '@/components/Container'
import logoLaravel from '@/images/logos/laravel.svg'
import * as React from "react";


export default function Hero() {
  return (
    <Container className="pb-16 pt-20 text-center lg:pt-32">
      <h1 className="mx-auto max-w-4xl font-display text-5xl font-medium tracking-tight text-slate-900 sm:text-5xl">
        Security for communication platforms
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg tracking-tight text-slate-700">
        Uncover risks in your WebRTC, secure messaging, AI bots, and VoIP stack.
      </p>
      <div className="mt-10 flex justify-center gap-x-6">
        <Button href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">Meet with the founder</Button>
        <Button
          href="/secure-your-business"
          variant="outline"
        >
          <span className="ml-3">Request more information</span>
        </Button>
      </div>
      <div className="mt-36 lg:mt-44">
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
              { name: 'Call Center USA', logo: "/images/customers/callcenterusa.png" },
            ],
            [
              { name: 'Advantage TeleMessaging', logo: "/images/customers/atm.png" },
              { name: 'ASuperior Call Center', logo: "/images/customers/ascc.webp" },
              { name: 'MedConnectUSA', logo: "/images/customers/medconnect.png" },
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
