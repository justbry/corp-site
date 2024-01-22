import Head from 'next/head'
import NavBar from "@/components/navbar";
import Footer from "@/components/footer";
import * as React from "react";
import CheckCardHighLevel from "@/pages/tools/components/CheckCardHighLevel";
import Recommendations from "@/pages/tools/components/Recommendations";
import CheckCardDetail from "@/pages/tools/components/CheckCardDetail";
import {useState, useEffect} from "react";
import {useRouter} from "next/router";


const AccordionItem = ({ header, text }) => {
    const [active, setActive] = useState(false);

    const handleToggle = () => {
        event.preventDefault();
        setActive(!active);
    };

    return (
        <div className="mb-10 rounded-lg bg-white px-7 py-6 shadow-[0px_4px_18px_0px_rgba(0,0,0,0.07)] dark:bg-dark-2 md:px-10 md:py-8">
            <button
                className={`faq-btn flex w-full items-center justify-between text-left`}
                onClick={() => handleToggle()}
            >
                <h4 className="mr-2 text-base font-semibold text-rh-blue-900 sm:text-lg md:text-xl lg:text-xl">
                    {header}
                </h4>
                <span className="icon inline-flex h-8 w-full max-w-[32px] items-center justify-center rounded-full border-2 border-primary text-lg font-semibold text-primary">
          {active ? "-" : "+"}
        </span>
            </button>

            <div className={`${active ? "block" : "hidden"}`}>
                <p className="text-relaxed pt-6 text-base text-body-color dark:text-dark-6">
                    {text}
                </p>
            </div>
        </div>
    );
};

export default function Home() {
    const router = useRouter();
    const { email } = router.query;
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
            "one",
            "two",
            "three"
        ]
    });
    const RetryDelayInSeconds = 5;

    useEffect(() => {
        let isMounted = true;
        let retryTimer;

        const fetchData = () => {
            fetch(`https://7qjokuwqg2.execute-api.us-east-1.amazonaws.com/dev/${email}`)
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

        if (email) {
            fetchData();
        }

        return () => {
            isMounted = false;
            // Clear the retry timer if the component unmounts
            clearTimeout(retryTimer);
        };
    }, [email]); // Watch for changes in 'email'

    // const response = {
    //     "status": "complete",
    //     "SPF": {
    //         "result": "pass",
    //         "source_ip": "1.2.3.4",
    //         "reason": null,
    //     },
    //     "DKIM": {
    //         "result": "fail",
    //         "selector": "s1",
    //         "reason": null,
    //     },
    //     "DMARC": {
    //         "result": "pass",
    //         "policy": "none",
    //         "reason": null,
    //     },
    //     "recommendations": [
    //         "one",
    //         "two",
    //         "three"
    //     ]
    // }

  return (
    <>
      <Head>
        <title>Detect Email Authentication Issues | Relay Hawk</title>
          <link rel="canonical" href="https://www.relayhawk.com/lp/telephone-answering-services-cybersecurity-report" />
          <meta name="title" property="og:title" content="Detect Email Authentication Issues" />
          <meta name="description" property="og:description" content="Don't end up in junk mail. Identify email authentication issues in under two minutes." />
          <meta name="url" property="og:url" content="https://www.relayhawk.com/lp/telephone-answering-services-cybersecurity-report" />
          {/* todo: add image*/}
          <meta name="image" property="og:image" content="https://www.relayhawk.com/images/2023-answering-service-cybersecurity-report.png" />
          <meta name="type" property="og:website" content="website" />

          {/* twitter information */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:site" content="@relay_hawk" />
          <meta name="twitter:title" content="2023 Answering Service Cybersecurity Report by Relay Hawk" />
          <meta name="twitter:description" content="See how your answering service's cybersecurity compares to the rest of the industry." />
          {/* todo: add image*/}
          <meta name="twitter:image" content="https://www.relayhawk.com/images/2023-answering-service-cybersecurity-report.png" />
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
                  />
                  <CheckCardHighLevel
                      CheckType="DKIM"
                      Status={response.DKIM.result}
                      Button="View Details"
                  />
                  <CheckCardHighLevel
                      CheckType="DMARC"
                      Status={response.DMARC.result}
                      Button="View Details"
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
                    />
                    <CheckCardDetail
                        CheckType="DKIM"
                        ResultObject={response.DKIM}
                        Button="Read more about DKIM on our blog"
                    />
                    <CheckCardDetail
                        CheckType="DMARC"
                        ResultObject={response.DMARC}
                        Button="Read more about DMARC on our blog"
                    />
                </div>
        </div>
          <div className="w-full flex items-center justify-center">
              <div className="max-w-[1200px] w-full">
              <AccordionItem
                  header="Email Headers"
                  text="Not implemented"
              />
              </div>
          </div>



          <Footer />
      </div>
    </>
  )
}
