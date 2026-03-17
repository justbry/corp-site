// draft: true — dynamic route ([email]) has no getStaticPaths; will 404 on Cloudflare Pages static export.
// Requires server-side rendering (Next.js server or Vercel) to resolve router.query at runtime.
export const draft = true;

import Head from 'next/head'
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from "react";
import CheckCardHighLevel from "@/pages/tools/components/CheckCardHighLevel";
import Recommendations from "@/pages/tools/components/Recommendations";
import CheckCardDetail from "@/pages/tools/components/CheckCardDetail";
import {useState, useEffect} from "react";
import {useRouter} from "next/router";
import Headers from "@/pages/tools/components/Headers";


export default function Home() {
    const router = useRouter();
    const { email: emailPrefix } = router.query;

    useEffect(() => {
        if (typeof window !== 'undefined' && !emailPrefix) {
            console.warn('[draft] /tools/email-authentication/[email]: emailPrefix undefined — dynamic route not resolved. This page requires a Next.js server or Vercel; it will 404 on Cloudflare Pages static export.');
        }
    }, [emailPrefix]);
    const [response, setResponse] = useState({
        "status": "complete",
        "SPF": {
            "result": "loading",
            "source_ip": "loading",
            "reason": null,
        },
        "DKIM": {
            "result": "loading",
            "selector": "loading",
            "reason": null,
        },
        "DMARC": {
            "result": "loading",
            "policy": "loading",
            "reason": null,
        },
        "recommendations": [
            "loading",
        ],
        "debug": {
            "headers": [],
            "dmarc_record": "loading",
            "dmarc_policy": "loading",
        }
    });
    const RetryDelayInSeconds = 5;

    useEffect(() => {
        let isMounted = true;
        let retryTimer;

        const fetchData = () => {
            fetch(`https://7qjokuwqg2.execute-api.us-east-1.amazonaws.com/dev/${emailPrefix}`)
                .then((r) => {
                    if (!r.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return r.json();
                })
                .then((responseData) => {
                    if (isMounted) {
                        setResponse(responseData); // Store the fetched data in 'data'
                    }
                })
                .catch((error) => {
                    console.error('There was a problem with the API request:', error);
                    // Retry the API call after the specified delay
                    retryTimer = setTimeout(fetchData, RetryDelayInSeconds * 1000);
                });
        };

        if (emailPrefix) {
            fetchData();
        }

        return () => {
            isMounted = false;
            // Clear the retry timer if the component unmounts
            clearTimeout(retryTimer);
        };
    }, [emailPrefix]); // Watch for changes in 'email'

  return (
    <>
      <Head>
        <title>Detect Email Authentication Issues | Relay Hawk</title>
          <link rel="canonical" href={`https://www.relayhawk.com/tools/email-authentication/${emailPrefix}`} />
          <meta name="title" property="og:title" content="Email Authentication Results" />
          <meta name="description" property="og:description" content="Don't end up in junk mail. Identify email authentication issues in under two minutes." />
          <meta name="url" property="og:url" content={`https://www.relayhawk.com/tools/email-authentication/${emailPrefix}`} />
          <meta name="image" property="og:image" content="https://www.relayhawk.com/images/email-authentication.png" />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="Detect Email Authentication Issues" />
          <meta name="twitter:description" content="Don't end up in junk mail. Identify email authentication issues in under two minutes." />
          <meta name="twitter:image" content="https://www.relayhawk.com/images/email-authentication.png" />
      </Head>
      <div>
        <NavBar></NavBar>
        {/* center all content */}
        <div className="p-8 sm:p-9 md:p-7 xl:p-9 w-full flex items-center justify-center flex-col py-64px gap-32px">
          <div className="max-w-[1000px] flex-col items-center justify-center items-start gap-24px inline-flex mx-auto">
            <section className="bg-gray-2 dark:bg-dark">
              <div className="container">
                <div className="grid gap-24px sm:grid-cols-1 lg:grid-cols-3 ">
                  <CheckCardHighLevel
                      CheckType="SPF"
                      Status={response.SPF.result}
                      Button="View Details"
                      EmailPrefix={emailPrefix}
                  />
                  <CheckCardHighLevel
                      CheckType="DKIM"
                      Status={response.DKIM.result}
                      Button="View Details"
                      EmailPrefix={emailPrefix}
                  />
                  <CheckCardHighLevel
                      CheckType="DMARC"
                      Status={response.DMARC.result}
                      Button="View Details"
                      EmailPrefix={emailPrefix}
                  />
                </div>
              </div>
            </section>
          </div>
                  <Recommendations
                      recommendations={response.recommendations}
                  />
                <div className="max-w-[1200px] flex flex-col gap-24px w-full">
                    <CheckCardDetail
                        CheckType="SPF"
                        ResultObject={response.SPF}
                        Button="Read more about SPF on our blog"
                        BtnHref="https://www.relayhawk.com/blog/a-guide-to-authenticate-emails-with-spf-dkim-and-dmarc#why-do-we-have-spf-"
                    />
                    <CheckCardDetail
                        CheckType="DKIM"
                        ResultObject={response.DKIM}
                        Button="Read more about DKIM on our blog"
                        BtnHref="https://www.relayhawk.com/blog/a-guide-to-authenticate-emails-with-spf-dkim-and-dmarc#why-do-we-have-dkim-"
                    />
                    <CheckCardDetail
                        CheckType="DMARC"
                        ResultObject={response.DMARC}
                        Button="Read more about DMARC on our blog"
                        BtnHref="https://www.relayhawk.com/blog/a-guide-to-authenticate-emails-with-spf-dkim-and-dmarc#why-do-we-have-dmarc-"
                    />
                </div>
        </div>
          <div className="w-full flex items-center justify-center">
              <div className="max-w-[1200px] w-full">
                  <Headers
                      header="Email Headers"
                      headers={response.debug.headers}
                      />
              </div>
          </div>



          <Footer />
      </div>
    </>
  )
}
