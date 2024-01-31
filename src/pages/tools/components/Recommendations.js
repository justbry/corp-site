import React from "react";

const Recommendations = ({
                        status,
                        recommendations
                    }) => {
    return (
        <>
           <div className="w-full max-w-[1200px] bg-rh-neutral-200 rounded-lg">
               <div className="px-24px py-32px">
                   <h2 className="text-xl font-semibold">Recommendations</h2>
                   <ul className="list-disc pl-4">
                      {/* todo: handle no recommendations*/}
                      {recommendations.map((recommendation, index) => (
                            <li key={index} className="mb-2">
                                <p>{recommendation}</p>
                            </li>
                        ))}
                   </ul>
               </div>
           </div>
        </>
    );
};

Recommendations.defaultProps = {
    recommendations: [], // Provide a default empty array
};

export default Recommendations;