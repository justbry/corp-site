import Head from 'next/head'
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from "react";


export default function Home() {
    const posts = [
        {
            id: 9,
            title: 'Don’t End up in the Junk Folder - Authenticate Your Emails With SPF, DKIM, and DMARC',
            href: '/blog/a-guide-to-authenticate-emails-with-spf-dkim-and-dmarc',
            description:
                'Learn how to meet the requirements for authenticating emails or your messages could end up in your sales prospects’ or customers\' spam filters.',
            imageUrl:
                '/blog/hero-email-authentication.png',
            date: 'Feb 2, 2024',
            datetime: '2024-02-02',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 8,
            title: 'Relay Hawk Joins TinySeed’s Fall 2023 Accelerator Program',
            href: '/blog/tiny-seed-fall-2023-accelerator-program',
            description:
                'Learn about Relay Hawk\'s acceptance to the TinySeed Accelerator Program.',
            imageUrl:
                '/blog/tiny-seed-fall-2023-accelerator-program.png',
            date: 'Nov 6, 2023',
            datetime: '2023-11-06',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 1,
            title: 'Unmasking the Threat of SMS Pumping Attacks',
            href: '/blog/protecting-answering-services-from-sms-pumping-attacks',
            description:
                'Learn how SMS pumping attacks can impact your answering service.',
            imageUrl:
                '/blog/protecting-answering-services-from-sms-pumping-attacks.png',
            date: 'Aug 17, 2023',
            datetime: '2023-08-17',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 2,
            title: 'ATSI and Relay Hawk Announce a Partnership',
            href: '/blog/atsi-and-relay-hawk-partnership-announcement',
            description:
                'Learn how ATSI and Relay Hawk\'s partnership provides comprehensive security solutions tailored to the unique needs of answering services.',
            imageUrl:
                '/blog/atsi-and-relay-hawk-partnership-announcement.png',
            date: 'Aug 1, 2023',
            datetime: '2023-08-01',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 3,
            title: 'Disclosing Security Vulnerabilities to Answering Service Vendors',
            description:
                'Learn how Relay Hawk discloses software vulnerabilities in TAS vendors\' software.',
            href: '/blog/disclosing-security-vulnerabilities-to-answering-service-vendors',
            imageUrl:
                '/blog/disclosing-security-vulnerabilities-to-answering-service-vendors.png',
            date: 'Jul 18, 2023',
            datetime: '2023-07-18',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 4,
            title: 'Navigating Cybersecurity Challenges in Answering Services: Insights from ATSI 2023',
            description:
                'Discover valuable insights into navigating cybersecurity challenges within the answering service industry, as discussed during the 2023 annual ATSI conference.',
            href: '/blog/cybersecurity-insights-from-atsi-2023',
            imageUrl:
                '/blog/cybersecurity-insights-from-atsi-2023.png',
            date: 'Jun 28, 2023',
            datetime: '2023-06-28',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 5,
            title: 'Protect Your Call Center from this Targeted Phishing Email',
            description:
                'Learn how to protect your call center employees from this phishing campaign.',
            href: '/blog/phishing-email-targeted-at-call-centers',
            imageUrl:
                '/blog/protect-your-call-center-from-this-targeted-phishing-email.png',
            date: 'Apr 12, 2023',
            datetime: '2023-04-12',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 6,
            title: 'A Guide to Creating and Managing Passwords',
            description:
                'Learn the best ways to create and manage your passwords.',
            href: '/blog/a-guide-to-creating-and-managing-passwords',
            imageUrl:
                '/blog/a-guide-to-creating-and-managing-passwords.png',
            date: 'Mar 27, 2023',
            datetime: '2023-03-27',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
        {
            id: 7,
            title: 'Why would a hacker target my business?',
            description:
                'Learn why a hacker would target a small business rather than a large enterprise.',
            href: '/blog/why-would-a-hacker-target-my-business',
            imageUrl:
                '/blog/why-would-a-hacker-target-my-business.png',
            date: 'Nov 8, 2022',
            datetime: '2022-11-08',
            category: { },
            author: {
                name: 'Justin Massey',
                role: 'Founder',
                href: '#',
                imageUrl:
                    '/images/justinmassey.jpg',
            },
        },
    ]

  return (
    <>
      <Head>
        <title>The Relay | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/blog" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/*<meta name="description" content="Generated by create next app" />*/}
        {/*<meta name="viewport" content="width=device-width, initial-scale=1" />*/}
        {/*<link rel="icon" href="/favicon.ico" />*/}
      </Head>
      <div>
          <NavBar />
      <div className="bg-white py-64px">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                  <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">The Relay</h2>
                  <p className="mt-2 text-lg leading-8 text-gray-600">
                      Learn how to secure your business.
                  </p>
              </div>
              <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                  {posts.map((post) => (
                      <article key={post.id} className="flex flex-col items-start justify-between">
                          <div className="relative w-full">
                              <a href={post.href}>
                                  <img
                                      src={post.imageUrl}
                                      alt=""
                                      className="aspect-[16/9] w-full rounded-2xl bg-gray-100 object-cover sm:aspect-[2/1] lg:aspect-[3/2]"
                                  />
                                  <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-gray-900/10" />
                              </a>
                          </div>
                          <div className="max-w-xl">
                              <div className="mt-8 flex items-center gap-x-4 text-xs">
                                  <time dateTime={post.datetime} className="text-gray-500">
                                      {post.date}
                                  </time>
                                  <a
                                      href={post.category.href}
                                      className="relative z-10 rounded-full bg-gray-50 px-3 py-1.5 font-medium text-gray-600 hover:bg-gray-100"
                                  >
                                      {post.category.title}
                                  </a>
                              </div>
                              <div className="group relative">
                                  <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
                                      <a href={post.href}>
                                          <span className="absolute inset-0" />
                                          {post.title}
                                      </a>
                                  </h3>
                                  <p className="mt-5 line-clamp-3 text-sm leading-6 text-gray-600">{post.description}</p>
                              </div>
                              <div className="relative mt-8 flex items-center gap-x-4">
                                  <img src={post.author.imageUrl} alt="" className="h-10 w-10 rounded-full bg-gray-100" />
                                  <div className="text-sm leading-6">
                                      <p className="font-semibold text-gray-900">
                                          {/*<a href={post.author.href}>*/}
                                              <span className="absolute inset-0" />
                                              {post.author.name}
                                          {/*</a>*/}
                                      </p>
                                      <p className="text-gray-600">{post.author.role}</p>
                                  </div>
                              </div>
                          </div>
                      </article>
                  ))}
              </div>
          </div>
      </div>

          <Footer />
      </div>

    </>
  )
}
