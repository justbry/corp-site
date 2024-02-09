import React from "react";

const Recommendations = ({
                        status,
                        recommendations
                    }) => {
    return (
        <>
           <div className="w-full max-w-[1200px] bg-rh-neutral-200 rounded-lg">
               <div className="px-24px py-32px flex flex-col gap-16px">
                   <h2 className="text-xl font-semibold">Recommendations</h2>
                   <ul className="list-disc pl-4">
                      {/* todo: handle no recommendations*/}
                      {recommendations.map((recommendation, index) => (
                            <li key={index} className="mb-2">
                                <p>{recommendation}</p>
                            </li>
                        ))}
                   </ul>
                   <h2 className="text-xl font-semibold">Want to discuss these results with Relay Hawk?</h2>
                   <div className="flex gap-x-6">
                       <a
                           target="_blank"
                           href="https://meetings.hubspot.com/justin-massey/email-security-review"
                           className="rounded-md bg-rh-blue-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-rh-blue-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                       >
                           Book a meeting
                       </a>
                   </div>
               </div>
           </div>
        </>
    );
};

Recommendations.defaultProps = {
    recommendations: [], // Provide a default empty array
};

export default Recommendations;