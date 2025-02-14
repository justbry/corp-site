import * as React from "react";

export default function TestimonialsGrid({ testimonials }) {
    return (
        <div className="bg-rh-neutral-100 py-64px sm:py-96px">
            <div className="mx-auto max-w-7xl px-24px lg:px-32px">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold text-rh-blue-500">Testimonials</h2>
                    <p className="mt-8px text-3xl font-semibold tracking-tight text-rh-blue-900 sm:text-4xl">
                        What Our Students Are Saying
                    </p>
                </div>
                <div className="mx-auto mt-48px flow-root max-w-2xl sm:mt-64px lg:mx-0 lg:max-w-none">
                    <div className="grid grid-cols-1 gap-32px sm:grid-cols-2 lg:grid-cols-3">
                        {testimonials.map((testimonial, index) => (
                            <div key={index}>
                                <figure className="rounded-2xl bg-rh-neutral-200 p-32px text-base h-full">
                                    <blockquote className="text-rh-blue-900">
                                        <p>{`"${testimonial.body}"`}</p>
                                    </blockquote>
                                    <figcaption className="mt-24px flex items-center gap-x-16px">
                                        <img 
                                            alt="" 
                                            src={testimonial.author.imageUrl} 
                                            className="h-40px w-40px rounded-full bg-rh-neutral-300"
                                        />
                                        <div>
                                            <div className="font-semibold text-rh-blue-900">
                                                {testimonial.author.name}
                                            </div>
                                            <div className="text-rh-neutral-700">
                                                {testimonial.author.role}
                                            </div>
                                        </div>
                                    </figcaption>
                                </figure>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
} 