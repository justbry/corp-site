import React from "react";
import {Container} from "@/components/aws-lead-magnet/Container";
import { ArrowPathIcon, CloudArrowUpIcon, LockClosedIcon } from '@heroicons/react/20/solid'


const features = [
  {
    name: 'Accidentally Exposed Services',
    description:
      'Identifying what is exposed to the Internet over AWS Security groups is difficult. You may inadvertently expose EC2 Instances, RDS databases, ECS clusters, etc.',
    href: '#',
    icon: CloudArrowUpIcon,
  },
  {
    name: 'Unsecured API Gateways',
    description:
      'API Gateways are often available without authentication or authorization. This allows attackers to access these API gateways without credentials.',
    href: '#',
    icon: LockClosedIcon,
  },
  {
    name: 'Misconfigured S3 Buckets',
    description:
      'Sensitive data is stored in S3 buckets. However, many S3 buckets are open to the Internet and do not require authentication to access the data.',
    href: '#',
    icon: ArrowPathIcon,
  },
]

export default function ValueProps() {
    return (
        <Container className=" py-24 sm:py-32 lg:py-40">
            <div className="mx-auto max-w-2xl lg:text-center">
                {/*<h2 className="text-base font-semibold leading-7 text-indigo-600">Deploy faster</h2>*/}
                <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                    Top sources of AWS account compromise
                </p>
                <p className="mt-6 text-lg leading-8 text-gray-600">
                    There are many different ways AWS accounts are compromised. These are just a few that we look for in this free security assessment.
                </p>
            </div>
            <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                    {features.map((feature) => (
                        <div key={feature.name} className="flex flex-col">
                            <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                                <feature.icon aria-hidden="true" className="h-5 w-5 flex-none text-indigo-600"/>
                                {feature.name}
                            </dt>
                            <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                                <p className="flex-auto">{feature.description}</p>
                                {/*<p className="mt-6">*/}
                                {/*    <a href={feature.href} className="text-sm font-semibold leading-6 text-indigo-600">*/}
                                {/*        Learn more <span aria-hidden="true">→</span>*/}
                                {/*    </a>*/}
                                {/*</p>*/}
                            </dd>
                        </div>
                    ))}
                </dl>
            </div>
        </Container>
    )
}