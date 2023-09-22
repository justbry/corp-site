import * as React from "react";
import {useForm} from "react-hook-form";
import Box from "@mui/material/Box";

export default function EmailFormSubmissiononDark(props) {
    const [submitted, setSubmitted] = React.useState(false);
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    function onSubmit() {
        setSubmitted(true)
    }
    if (submitted) {
        return (
            <div className="text-rh-neutral-900 text-center">
                Thank you your reaching out to us! We will be in touch soon. If you would like to schedule a meeting, you can do so <a className=" text-rh-blue-500 underline" href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro">here</a>.
            </div>
        )
    } else {
        return (
            <Box className=" flex flex-row justify-center items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
                <div className="relative w-[400px]">
                    <label htmlFor="email"
                           // className="absolute -top-2 left-2 inline-block bg-white px-1 text-xs font-medium text-rh-neutral-900"
                           className="block px-1 text-xs font-medium text-white"
                    >
                        E-mail
                    </label>
                    <div className="mt-2 flex gap-8px">
                        <div className="w-full">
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
                        <div className="min-w-[120px]">
                            <button type="submit"
                                    className="rounded-md bg-white px-16px py-12px
                                text-sm font-semibold text-rh-blue-600 shadow-sm hover:bg-rh-blue-100
                                focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
                                focus-visible:outline-rh-blue-500
                                h-48px
                                ">
                                Learn More
                            </button>
                        </div>
                    </div>
                </div>

            </Box>
        )
    }
}