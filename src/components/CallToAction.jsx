import Image from 'next/image'

import Button from '@/components/ButtonTwo'
import { Container } from '@/components/Container'
import backgroundImage from '@/images/background-call-to-action.jpg'

export default function CallToAction() {
  return (
    <section
      id="get-started-today"
      className="relative overflow-hidden bg-rh-blue-700 py-32"
    >
      <Container className="relative">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl">
            2024 TAS State of Cybersecurity
          </h2>
          <p className="mt-4 text-lg tracking-tight text-white">
            ATSI and Relay Hawk surveyed answering services to understand how cybersecurity impacts their businesses and the technical controls they implement.
          </p>
          <Button href="/lp/tas-state-of-cybersecurity" color="white" className="mt-10">
            Read the report
          </Button>
        </div>
      </Container>
    </section>
  )
}
