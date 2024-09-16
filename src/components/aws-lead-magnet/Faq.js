import { Disclosure } from '@headlessui/react'
import { MinusSmallIcon, PlusSmallIcon } from '@heroicons/react/24/outline'
import {Container} from "@/components/aws-lead-magnet/Container";

const faqs = [
  {
    question: "What level of access is needed for this report?",
    answer: "You will need to grant Relay Hawk's AWS account the SecurityAudit permission to whatever AWS account you want to conduct a security assessment on. This grants us access to configuration metadata. This permission does not grant us access to your sensitive data. Furthermore, this permission does not permit us to download S3 objects, access EC2 instances, or see snapshots.",
  },
  {
    question: "What happens when Relay Hawk discovers a security issue with an AWS account?",
    answer: "Relay Hawk provides remediation advice for every issue. You can also set up a call with Relay Hawk to review the security issue.",
  },
]

export default function FAQ() {
  return (
    <Container className=" py-24 sm:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl divide-y divide-gray-900/10">
          <h2 className="text-2xl font-bold leading-10 tracking-tight text-gray-900">Frequently asked questions</h2>
          <dl className="mt-10 space-y-6 divide-y divide-gray-900/10">
            {faqs.map((faq) => (
              <Disclosure key={faq.question} as="div" className="pt-6">
                <dt>
                  <Disclosure.Button className="group flex w-full items-start justify-between text-left text-gray-900">
                    <span className="text-base font-semibold leading-7">{faq.question}</span>
                    <span className="ml-6 flex h-7 items-center">
                      <PlusSmallIcon aria-hidden="true" className="h-6 w-6 group-data-[open]:hidden" />
                      <MinusSmallIcon aria-hidden="true" className="h-6 w-6 [.group:not([data-open])_&]:hidden" />
                    </span>
                  </Disclosure.Button>
                </dt>
                <Disclosure.Panel as="dd" className="mt-2 pr-12">
                  <p className="text-base leading-7 text-gray-600">{faq.answer}</p>
                </Disclosure.Panel>
              </Disclosure>
            ))}
          </dl>
        </div>
    </Container>
  )
}