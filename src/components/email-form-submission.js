import * as React from "react";
import {useForm} from "react-hook-form";
import { Fragment } from "react";
import {GoogleTagManager, sendGTMEvent} from '@next/third-parties/google'

export default function EmailFormSubmission({ children = "Learn More", submittedText , theme, align, formName }) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const defaultSubmittedText = (
        <Fragment>
            Thank you for reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className="${theme === 'dark' ? 'text-white' : 'text-rh-blue-500'} underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.
        </Fragment>
    );
    const defaultAlign = "center"

    // Use the provided submittedText prop if available, otherwise use the default
    const finalSubmittedText = submittedText || defaultSubmittedText;
    const finalAlign = align || defaultAlign;

    function onSubmit() {
        sendGTMEvent('event', 'generate_lead')
        sendGTMEvent({ 'event': 'generate_lead'})
        console.log('here')
        setSubmitted(true)
    }
    if (submitted) {
        return (
            <div className={`${theme === 'dark' ? 'text-white' : 'text-rh-neutral-900'} ${finalAlign === 'center' ? 'text-center' :''} `}>
                {/*Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.*/}
                {finalSubmittedText}
            </div>
        )
    } else {
        return (
            <form onSubmit={handleSubmit(onSubmit)} className={`${formName}`}>
                <div className={` flex flex-col gap-12px ${finalAlign === 'center' ? 'items-center' : ''}`}>
                    <div className={`flex flex-col w-full md:flex-row ${finalAlign === 'center' ? 'justify-center' : ''} gap-16px`}>
                <div className="relative md:w-[300px] md:min-w-[300px]">
                    <label htmlFor="email"
                           className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900">
                        E-mail
                    </label>
                    <input type="text" name="email" id="email"
                           className="block w-full rounded-md border-0 py-12px text-rh-neutral-900 h-48px
                           sm:text-sm
                           sm:leading-6 bg-white
                           shadow-sm
                           ring-1 ring-inset ring-rh-neutral-300 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400
                           placeholder:text-rh-neutral-400"
                           placeholder="your.name@answeringservice.com"
                           {...register("email", {
                                   required: true,
                                   pattern: {
                                       value: /\S+@\S+\.\S+/,
                                       message: "This does not look like a valid email address."
                                   }
                               }
                           )}
                    />
                    {errors.email &&
                        <div className=" text-rh-red-200">
                            {errors.email.message}
                        </div>
                    }
                </div>
                <button type="submit"
                        className={`rounded-md px-16px py-12px
                        text-sm font-semibold shadow-sm 
                        focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                        h-48px w-full md:w-[150px]
                        ${theme === 'dark' ? 'bg-white text-rh-blue-900 focus-visible:outline-rh-blue-100 hover:bg-rh-blue-100' : 
                            'bg-rh-blue-500 text-white focus-visible:outline-rh-blue-500 hover:bg-rh-blue-600'}`}

                >
                    {children}
                </button>
            </div>
                    <div className={` text-sm ${theme === 'dark' ? 'text-white' : 'text-rh-blue-900'}`}>
                        By registering, you agree to Relay Hawk's <a href="/legal/privacy-policy">Privacy Policy</a>.
                    </div>
                </div>
                </form>

        )
    }
}