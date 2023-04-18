import React, {createElement, useEffect, useState, Fragment, useCallback } from "react"
import Box from "@mui/material/Box";
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LogoWhite from "@/components/logo-horizontal-white.svg";
import QuoteRight from "@/components/quote-right.svg";
import QuoteLeft from "@/components/quote-left.svg";
import Image from 'next/image'
import Button from "@/components/button";
import matter from "gray-matter";
import ReactMarkdown from 'react-markdown'
import { useForm } from "react-hook-form";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
    GoogleReCaptchaProvider,
    useGoogleReCaptcha
} from 'react-google-recaptcha-v3';



// for now we will only store the email. There is likely a future that we store more things like responses from other APIs (e.g. have i been pwn)
const userObject = {
    "email": "",
    "submission_id": "",
    "submission_time": "",
}

function Footer(props){
    return (
        <div className=" bg-rh-blue-900 flex flex-col p-24px text-white text-xs gap-[12px] w-full">
            <div>Copyright 2023 Relay Hawk, Inc.</div>
            <div><a className=" hover:underline" href="/legal">Legal</a> | <a className=" hover:underline" href="/legal/privacy-policy">Privacy Policy</a></div>
        </div>
    )
}

function nextQuestion(questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer) {

    // The first step is to add the answers to the questions
    if (q_answer) {
        const updatedQuestions = [...questions]; // create a new array by copying the existing questions array
        updatedQuestions[questionIndex] = {...updatedQuestions[questionIndex], answer: q_answer}; // update the object at the specific index with the new answer
        
        // we need to see if we need to change the `to_recommend` true
        // first we see if there is any value in the `recommendation`. If it is `false` then we know there is no false
        if (updatedQuestions[questionIndex]["recommendation"]) {
            if (q_answer.some(answer => updatedQuestions[questionIndex]["eliminating_options"].includes(answer))) {
                console.log("found eliminating option")
                updatedQuestions[questionIndex] = {...updatedQuestions[questionIndex], to_recommend: false}
            } else {
                console.log("not eliminating. recommending this")
                updatedQuestions[questionIndex] = {...updatedQuestions[questionIndex], to_recommend: true}
            }
        }
        else {
            console.log('no recommendation')
        }
        
        setQuestions(updatedQuestions); // update the state with the new array
    }

    // the next step is to see if we need to add this to the list of recommendations

    // the final step is to go to the next question
    const nextIndex = questionIndex + 1;
    if (nextIndex >= questions.length) {
        // if we have completed all questions, lets change to the results
        setPhase("ranking")
    } else {
        setQuestionIndex(nextIndex);
    }
}

function backOneQuestion(questionIndex, setQuestionIndex) {
    const previousIndex = questionIndex - 1 ;
    setQuestionIndex(previousIndex)
}

function NextButton({questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer, text = "Next"  }){
    return (
        <Button onClick={() => nextQuestion(questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer)}>
            {text}
        </Button>
    )
}

function NavBar({help}){
    return (
        <div className="flex w-[100%] h-[80px] bg-rh-blue-500">
            <Box className="flex flex-row justify-start items-start w-[100%] box-border h-[80px]">
                <Box className="relative left-[32px] top-[calc(50%-32px/2)]">
                    <LogoWhite className="h-[32px]"  />
                </Box>
                {help ? (
                    <Box className="w-[40px] relative right-[32px] h-[32px] top-[calc(50%-32px/2)]">
                        <HelpOutlineIcon className="text-[32px] text-white" />
                    </Box>
                ) : null}
            </Box>

        </div>

    )
}

function Interstitial(props){
    return (
            <div className="flex flex-col items-start p-24px grow gap-16px">
                <div className="flex flex-col gap-16px  items-start p-32px bg-white rounded grow self-stretch" >
                    {props.children}
                </div>
                {/*<NextButton q_answer={null} {...props}/>*/}
                <NextButton
                    questionIndex={props.questionIndex}
                    setQuestionIndex={props.setQuestionIndex}
                    setPhase={props.setPhase}
                    questions={props.questions}
                    setQuestions={props.setQuestions}
                    q_answer={null}
                    />
            </div>
    )
}

function IntroPage(props){
    return (
        <Interstitial {...props}>
            <p>By starting the process to identify what you can do to improve your cybersecurity posture, you are leagues ahead of other businesses.</p>
            <p>We are going to ask you a few questions about your business to provide better recommendations for you.</p>
        </Interstitial>
    )
}


function Note(props){
    return (
        <div className="notes flex flex-row items-start p-16px w-full gap-16px bg-rh-neutral-200 rounded-md self-stretch">
            {props.note}
        </div>
    )
}

function SingleAnswer(props){
    function Button({children}){
        return (
            // note: I added the `md:hover:bg-rh-neutral-200` because there was some weird hover bg color being carried over to the next button on mobile devices
            <button type="button"
                    className="rounded-md bg-white p-16px text-sm font-semibold text-rh-neutral-900 ring-1 ring-inset ring-rh-neutral-500 md:hover:bg-rh-neutral-200 self-stretch text-left"
                    onClick={() => nextQuestion(props.questionIndex, props.setQuestionIndex, props.setPhase, props.questions, props.setQuestions, [children])}
            >
                {children}
            </button>
        )
    }
    console.log(props.note)
    return (
        // <div className="single-answer bg-white">
        //     <NavBar />
            <div className="flex flex-col items-start p-24px grow gap-16px bg-white w-full">
                <p>{props.question}</p>
                <div className="flex flex-col items-start gap-8px self-stretch">
                    {props.answers.map((answer, index) => (
                        <Button key={answer}>{answer}</Button>
                    ))}
                </div>
                {props.note && props.note.length > 0 &&
                    <Note note={props.note}/>
                }
            </div>
    )
}

function MultiAnswer(props) {
    // we need to maintain the state of all answers selected which will be passed to nextQuestion to store in the `questions` object
    const [selectedAnswers, setSelectedAnswers] = useState([]);

    // we will add the answer to the selectedAnswers array whenever the answer was not in the array
    const handleAnswerSelect = (answer) => {
        setSelectedAnswers((prevSelected) =>
            prevSelected.includes(answer)
                ? prevSelected.filter((a) => a !== answer)
                : [...prevSelected, answer]
        );
    };

    return (
            <div className="flex flex-col items-start p-24px grow gap-16px bg-white w-full">
                <p>{props.question}</p>
                <div className="flex flex-col items-start gap-8px self-stretch">
                    {props.answers.map((answer, index) => (
                        <PressableButton
                            key={answer}
                            answer={answer}
                            isSelected={selectedAnswers.includes(answer)}
                            onClick={handleAnswerSelect}
                        />
                    ))}
                </div>
                <NextButton
                    questionIndex={props.questionIndex}
                    setQuestionIndex={props.setQuestionIndex}
                    setPhase={props.setPhase}
                    questions={props.questions}
                    setQuestions={props.setQuestions}
                    q_answer={selectedAnswers}
                />
                {props.note && props.note.length > 0 &&
                    <Note note={props.note}/>
                }
            </div>
    );
}

function PressableButton({ answer, isSelected, onClick }) {
    const buttonClasses = `rounded-md p-16px text-sm font-semibold text-rh-neutral-900 self-stretch text-left ${
        isSelected
            ? "bg-rh-blue-300 text-rh-blue-900 md:hover:bg-rh-blue-600 hover:text-white ring-1 ring-inset ring-rh-blue-500"
            : "bg-white md:hover:bg-rh-neutral-200 ring-1 ring-inset ring-rh-neutral-500"
    }`;

    const handleButtonClick = () => {
        onClick(answer);
    };

    return (
        <button type="button" className={buttonClasses} onClick={handleButtonClick}>
            {answer}
        </button>
    );
}


function Employees(props){
    const question = "How many employees does your business employ?"
    const answers = [
        "1 - 25",
        "25 - 100",
        "100 - 250",
        "250+",
    ]
    return (
        <SingleAnswer
            question={question}
            answers={answers}
            {...props}
        />
    )
}

function ITTasks(props){
    const question = "Who handles your IT tasks?"
    const answers = [
        "Me",
        "An employee",
        "An outside company",
    ]
    return (
        <SingleAnswer
            question={question}
            answers={answers}
            {...props}
        />
    )
}

function Compliance(props){
    const question = "Select all regulatory bodies your business must comply with."
    const answers = [
        "Payment Card Industry (PCI)",
        "Health Insurance Portability & Accountability Act (HIPAA)",
        "Other",
        "None",
    ]
    return (
        <MultiAnswer
            question={question}
            answers={answers}
            {...props}
        />
    )
}

// function Rankings(props){
//     const question = "Select the security scenario that is most scary to you."
//     const answers = [
//         "An attacker logging into one of your email accounts.",
//         "A user downloading malware.",
//         "An attacker logging into your VPN.",
//     ]
//     return (
//         <SingleAnswer
//             question={question}
//             answers={answers}
//             {...props}
//         />
//     )
// }

function Loading(props) {
    const [showList, setShowList] = useState(false);
    const [listItems, setListItems] = useState([]);
    const listItemsArray = ["Putting our hacker hoodie on", "Prioritizing what is most important", "Simplifying security jargon"];

    useEffect(() => {
        const timers = listItemsArray.map((item, index) => {
            return setTimeout(() => {
                setListItems(prevItems => [...prevItems, item]);
            }, (index + 1) * 2000);
        });

        return () => {
            timers.forEach(timer => clearTimeout(timer));
        };
    }, []);

    return (
            <div className="flex flex-col items-start p-24px gap-16px w-full bg-rh-neutral-200 w-full grow">
                <div className="flex flex-col gap-16px  items-start p-32px bg-white rounded w-full self-stretch" >
                    <p>All of your work is done! Now sit back and let us crunch on some data!</p>
                    <ul>
                        {listItems.map(item => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
    );
}

function LandingPage(props){
    const { register, handleSubmit, formState: { errors }, reset } = useForm();

    const { executeRecaptcha } = useGoogleReCaptcha();

    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
            console.log('Execute recaptcha not yet available');
            return;
        }

        const token = await executeRecaptcha('UserStartLeadMagnet');
        return token
    }, [executeRecaptcha]);

    function send_to_rh(email, recaptchaToken) {
        fetch("https://tlmqd7ic4e.execute-api.us-east-1.amazonaws.com/start", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                recaptcha_token: recaptchaToken
            })
        })
            .then(response => response.json())
            .then(data => {
                props.setUser(prevUser => ({
                    ...prevUser,
                    email: email,
                    submission_id: data["submission_id"],
                    submission_time: data["submission_time"],
                }));
                console.log(props.user)
            })
            .catch(error => {
                console.error(error);
            });
    }

    function onSubmit(data){
        // changing phase before submitting recaptcha so the HTTP requests are made async.
        props.setPhase("questionnaire");
        handleReCaptchaVerify()
            .then(recaptchaToken=> {
                send_to_rh(data["email"], recaptchaToken)
            })
    }


    return (
            <Fragment>
            <div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] p-6 box-border">
                <p className="  border-[#2b333bff] text-4xl  leading-[122%]  font-objektiv mk1  font-[800] text-rh-neutral-900">
                    Discover the Most Impactful Improvement to Better Secure Your Business
                </p>
            </div>
            <div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-rh-neutral-900">
                {/*<div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-[rgba(35,31,32,1)]">*/}
                <div className=" flex flex-col justify-start items-start gap-4 w-[100%] h-[100%] p-6 box-border">
                    <p className="  border-[#ffffffff] text-lg  leading-[122%]  font-objektiv mk1  font-[500] text-white">
                        Get a personalized cybersecurity recommendation in under 5 minutes
                    </p>
                    <p className="  border-[#ffffffff] text-base  leading-[150%]  font-objektiv mk1  font-[400] text-white">
                        Please use your work email address because we will use it to inform
                        our security recommendations
                    </p>
                    <Box className=" flex flex-col justify-start items-start gap-2 w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="relative w-[100%]">
                            <label htmlFor="email"
                                   className="absolute -top-2 left-2 inline-block bg-rh-neutral-900 px-1 text-xs font-medium text-white">E-mail</label>
                            <input type="text" name="email" id="email"
                                   className="block w-full rounded-md border-0 py-1.5 text-rh-neutral-100 shadow-sm ring-1 ring-inset ring-rh-neutral-300 placeholder:text-rh-neutral-400 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 sm:text-sm sm:leading-6 bg-rh-neutral-900"
                                   placeholder="user@contoso.com"
                                   {...register("email", {
                                       required: true,
                                       pattern: {
                                           value: /\S+@\S+\.\S+/,
                                           message: "This does not look like a valid email address."
                                       }
                                   })}
                            />
                            {errors.email &&
                                <div className=" text-rh-red-200">
                                    {errors.email.message}
                                </div>
                            }
                        </div>
                        <Button type="submit">
                            Get Started
                        </Button>
                        {/*<NextButton view={props.view} setView={props.setView}  text="Get Started" />*/}
                    </Box>
                </div>
            </div>
            <div className=" flex flex-col justify-start items-start gap-6 w-[100%] p-6 box-border grow">
                <p className="  border-[#393f49ff] text-2xl  leading-[125%]  font-objektiv mk1  font-[500]">
                    Relay Hawk can help you...
                </p>
                <div className=" flex flex-col justify-center items-start gap-4 w-[undefinedundefined] box-border">
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A296?alt=media&token=b483c637-46b9-4ca7-b321-1ebd535533ea"
                            alt="Not Found"
                            className=" w-12 h-[100%]"
                        />
                        <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                            Protect your company from ransomware
                        </p>
                    </div>
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A301?alt=media&token=95cac9c1-62c9-4146-b712-b10f5f09da62"
                            alt="Not Found"
                            className=" w-12 h-[40.11px]"
                        />
                        <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                            Secure your IT infrastructure
                        </p>
                    </div>
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A310?alt=media&token=1b2ad903-0099-4de5-b332-a24357c16b37"
                            alt="Not Found"
                            className=" w-12 h-12"
                        />
                        <p className="  border-[#393f49ff] text-base  leading-[150%]  font-objektiv mk1  font-[400]">
                            Stay compliant with industry requirements
                        </p>
                    </div>
                </div>
            </div>
            </Fragment>
    )
}

function RequestMoreInfo({children}){
    const [clicked, setClicked] = useState(false);

    const handleClick = () => {
        setClicked(true);
    };

    return (
        <div className=" text-center">
            {clicked ? (
                <div className="text-center" >We will contact you with more information. You can also <a href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" className=" underline" target="_blank" rel="noopener noreferrer">schedule a call</a> with Relay Hawk.</div>
            ) : (
                <div className="text-center underline" onClick={handleClick}>{children}</div>
            )}
        </div>
    )
}

function RequestAssistance({children}){
    const [clicked, setClicked] = useState(false);
    const handleClick = () => {
        setClicked(true);
    };
    return (
        <div className=" flex">
            {clicked ? (
                <div className="text-center text-rh-neutral-800 grow" >We will reach out to you with more information on this recommendation. You can also <a href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" className=" underline" target="_blank" rel="noopener noreferrer">schedule a 30-minute meeting</a> to discuss this recommendation with Relay Hawk at no cost to you.</div>
                ) : (
                <button type="button"
                        className="rounded-md bg-white p-16px text-sm font-semibold text-rh-blue-500 ring-1 ring-inset ring-rh-neutral-500 hover:bg-rh-neutral-200 self-stretch grow"
                        onClick={handleClick}
                >
                    {children}
                </button>
                )}
        </div>
    )
}

function Results(props) {
    const [loading, setLoading] = useState(true)

    let question = ""

    if (props.questions.find(question => question.recommended === true)){
        question = props.questions.find(question => question.recommended === true)
    }
    else {
        question = {
            id: 0,
            recommendation: "# Conduct a risk assessment",
            to_recommend: true,
            recommended: true,
        }
    }

    const { data: matterData, content } = matter(question.recommendation);

    function send_to_rh() {
        console.log("ddddd")
        console.log(props.user)
        fetch("https://tlmqd7ic4e.execute-api.us-east-1.amazonaws.com/finish", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                submission_id: props.user.submission_id,
                submission_time: props.user.submission_time,
                email: props.user.email,
                results: props.questions
            })
        })
            .then(response => response.json())
            .then(data => {
                console.log('response from results')
                console.log(data)
                //    todo: set response id in user object
            })
            .catch(error => {
                console.error(error);
            });
    }
    send_to_rh()


    const customRenderers = {
        h1: ({children}) => <h1 className=" text-xl text-rh-neutral-800">{children}</h1>,
        ul: ({children}) => <ul className=" list-disc pl-16px">{children}</ul>,
        li:({children}) => <li className=" text-rh-neutral-700">{children}</li>,
        p: ({children}) => <p className=" text-rh-neutral-700">{children}</p>
    }


    function RenderMarkdown(props) {
        return(
            <ReactMarkdown
                children={props.content}
                components={customRenderers}
            />
        )
    }

    function h1(props) {

        return createElement(props.node.tagName, props, props.children);
    }

    function RenderMarkdown(props) {
        return(
            <ReactMarkdown
                children={props.content}
                components={customRenderers}
            />
        )
    }

    setTimeout(() => {
        setLoading(false);
    }, 8000);

    if (loading) {
        return <Loading />
    }
    else return (
        <div className=" w-full">
            {/* scorecard */}
            <div className="scorecard flex flex-col p-24px flex-start grow gap-32px ">
                <div><p>Your cybersecurity scorecard for <b>{props.user.email}</b>.</p></div>
                <div className=" flex flex-col flex-start shadow-[0_4px_24px_-0px_rgba(0,0,0,0.2)]">
                    <div>
                        <div className="rectangle h-12px bg-rh-red-400 rounded-t"></div>
                        <div className=" flex flex-col flex-start p-16px gap-24px grow">
                            <div className=" flex flex-col rounded">
                                <div className=" bg-rh-red-400 rounded-t px-24px pt-24px pb-12px text-4xl font-extrabold">Less Secure</div>
                                <div className=" bg-rh-red-200 rounded-b px-24px pt-12px pb-16px font-bold">than companies similar to your size</div>
                            </div>
                            <div className="  text-rh-blue-500 uppercase text-sm tracking-[.07em]">Your top recommendation</div>
                                <RenderMarkdown content={content}/>
                            {/*<div className=" text-xl text-rh-neutral-800">Implement a password manager.</div>*/}
                            {/*<div className=" text-rh-neutral-700">*/}
                            {/*    <p>Password managers are a secure way to create, manage, and store passwords. They allow you to:</p>*/}
                            {/*    <ul className=" list-disc pl-16px pt-16px">*/}
                            {/*        <li>Summarize how secure passwords are across your organization</li>*/}
                            {/*        <li>See the health of a single user's passwords, which can help you gauge your security and compliance posture</li>*/}
                            {/*        <li>Share passwords securely across your organization</li>*/}
                            {/*    </ul>*/}
                            {/*</div>*/}
                            <RequestAssistance>Request Assistance From Relay Hawk</RequestAssistance>
                            {/*<div className=" flex">*/}
                            {/*    <button type="button"*/}
                            {/*            className="rounded-md bg-white p-16px text-sm font-semibold text-rh-blue-500 ring-1 ring-inset ring-rh-neutral-500 hover:bg-rh-neutral-200 self-stretch grow"*/}
                            {/*    >*/}
                            {/*        Request Assistance From Relay Hawk*/}
                            {/*    </button>*/}
                            {/*</div>*/}

                        </div>
                        {/* todo: add a "See what else Relay Hawk found about your company" if I have time */}
                        {/*<div className=" flex flex-row flex-start p-16px grow">*/}
                        {/*    See what else Relay Hawk found about your company*/}
                        {/*</div>*/}
                    </div>
                </div>
            </div>

            {/* what can a hacker do */}
            <div className=" flex flex-col bg-rh-blue-500 overflow-hidden">
                <div className="h-[60px] w-[100%] bg-rh-blue-500">
                    <Image src="/images/white-blue-rounded-divider.svg" layout="responsive" width={0} height={0} />
                    {/*<Image src="/security-for-your-it-infrastructure.png" alt="security for your it infrastructure" height="313" width="400"/>*/}
                </div>
                {/* logo */}
                <div className=" flex flex-col grow items-center pb-32px">
                    <LogoWhite className="h-[48px]"  />
                </div>

                {/* quotes */}
                <div>
                    <div className=" relative left-[-8px] flex flex-col w-[263px] h-[150px]">
                        <div className=" bg-white rounded-[8px] p-24px">
                            What can a hacker do from outside my network?
                        </div>
                        <QuoteLeft className=" relative left-[30px] top-[-28px]" />
                    </div>
                    {/*<div className=" relative top-[-10px]">*/}
                    <div className=" relative flex flex-row-reverse grow">
                        {/* todo: the right quote bubble should be shifted 10 pixels to the right off screen. I can't figure out how to make it offscreen without increasing the width of the page. Leaving it like this for now.*/}
                        {/*<div className=" relative left-[8px] flex flex-col w-[263px] h-[150px]">*/}
                        <div className=" relative flex flex-col w-[263px] h-[150px]">
                            <div className=" bg-white rounded-[8px] p-24px">
                                What can a hacker do from inside my network?
                            </div>
                            <QuoteRight className=" relative left-[180px] top-[-28px]" />
                        </div>
                    {/*</div>*/}
                    </div>
                    <div>
                        <div className=" relative top-[-10px] left-[16px] flex flex-col w-[263px] ">
                            <div className=" bg-white rounded-[8px] p-24px">
                                What should I prioritize today?
                            </div>
                            <QuoteLeft className=" relative left-[30px] top-[-28px]" />
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className=" flex flex-col gap-24px grow text-white px-24px pb-24px">
                    <div className= "text-xl">
                        Relay Hawk identifies security risks with your IT infrastructure and processes. We will work with you to identify the fixes, remediate the issues, and reduce the likelihood of a successful cybersecurity attack.
                    </div>
                    <div className=" flex grow">
                        <div className=" flex grow">
                            <a className=" grow" href="https://meetings.hubspot.com/justin-massey/demo-15-minute" target="_blank" rel="noopener noreferrer">
                                <div className=" flex grow">
                                <button type="button"
                                        className=" grow rounded-md bg-rh-green-500 px-3 py-2 text-sm text-rh-neutral-800 shadow-sm hover:bg-rh-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-green-500 grow">
                                    Schedule a 15-minute demo
                                </button>
                                </div>
                            </a>
                        </div>
                    </div>
                    <RequestMoreInfo>Request More Information</RequestMoreInfo>
                </div>

            </div>

            {/* customers */}
            <div className=" flex flex-col px-32px py-24px gap-32px">
                <div className=" text-2xl text-center text-rh-blue-800 ">Current Customers</div>
                <div className=" flex flex-col gap-32px justify-center align-center">
                    <div className=" flex grow justify-center align-center">
                            <Image src="/images/customers/ambs.svg" width="250" height="70" />
                    </div>
                    <div className=" flex grow justify-center align-center">
                        <Image src="/images/customers/atm.png" width="200" height="105" />
                    </div>
                    <div className=" flex grow justify-center align-center">
                        <Image src="/images/customers/ascc.webp" width="270" height="67" />
                    </div>
                </div>
                <a className=" grow" href="https://meetings.hubspot.com/justin-massey/demo-15-minute" target="_blank" rel="noopener noreferrer">

                <button className="rounded-md bg-rh-blue-500 w-[100%] px-3.5 py-2.5 text-sm text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500">
                    Schedule a 15-minute demo
                </button>
                </a>

            </div>

            {/* footer Logo */}
            <div className=" bg-rh-blue-500 flex flex-col grow items-center p-64px">
                    <LogoWhite className="h-[48px]"  />
            </div>

            {/* Copyright and links */}
        </div>
    )
}

// Views is a map with the key being the friendly name of a view and the key being the component name for the view
// Order matters. When the `nextView` function is called, it goes to the next view in this map.


const qs = [
    {
        id: 13,
        type: 'interstitial',
        recommendation: null,
        question: 'By starting the process to identify what you can do to improve your cybersecurity posture, you are leagues ahead of other businesses. \n' +
            'We are going to ask you a few questions about your business to provide better recommendations for you.',
        options: [],
        eliminating_options: [],
        note: null,
        answer: null,
    },
    {
        id: 1,
        type: 'single',
        recommendation: null,
        question: 'How many employees does your business employ?',
        options: [
            "1 - 25", "25 - 100", "100 - 250", "250+",
        ],
        eliminating_options: [],
        note: null,
        answer: null,
    },
    {
        id: 2,
        type: 'single',
        recommendation: null,
        question: 'Who handles your IT tasks?',
        options: [
            "Me", "An employee", "An outside company", "Other"
        ],
        eliminating_options: [],
        note: "If there are multiple answers, please select who handles IT tasks the majority of the time.",
    },
    {
        id: 3,
        type: 'multi',
        recommendation: null,
        question: 'What regulatory bodies is your business required to comply with? Select all that apply.',
        options: [
            "Payment Card Industry (PCI)",
            "Health Insurance Portability & Accountability Act (HIPAA)",
            "Other",
            "None",
        ],
        eliminating_options: [],
        note: null
    },
    {
        id: 4,
        type: 'multi',
        recommendation: null,
        question: 'Where is your IT infrastructure hosted? Select all that apply.',
        options: [
            "On-premise",
            "Data center",
            "AWS, GCP, or Azure",
            "None of these",
        ],
        eliminating_options: [],
        note: null,
    },
    {
        id: 5,
        type: 'single',
        recommendation: null,
        question: 'Do you have any custom software?',
        options: [
            "Yes",
            "No",
        ],
        eliminating_options: [],
        note: null,
    },
    {
        id: 10,
        type: 'single',
        recommendation: "# Implement a password manager. \n" +
            "Password Managers are a secure way to create, manage, and store passwords. They allow you to: \n" +
            "* Summarize how secure passwords are cross your organization \n" +
            "* See the health of a single user's passwords, which can help you gaugue your security and compliance posture \n" +
            "* Share passwords securely across your organization \n" +
            "\n" +
            "Relay Hawk's top two recommended password managers for businesses are 1Password and LastPass.",
        to_recommend: false,
        recommended: false,
        ranking_question: "An employee re-using passwords",
        question: 'Does your business pay for a password manager for all employees?',
        options: [
            "Yes",
            "No",
        ],
        note: null,
        eliminating_options: ["Yes"],
    },
    {
        id: 11,
        type: 'single',
        recommendation: "implement MFA with VPN",
        to_recommend: false,
        recommended: false,
        ranking_question: "An attacker logging into your VPN",
        question: 'Are all employees required to use MFA when logging into the VPN?',
        options: [
            "Yes",
            "No",
            "I don't know",
            "I don't have a VPN"
        ],
        eliminating_options: ["Yes", "I don't have a VPN"],
        note: null,
    },
    {
        id: 12,
        type: 'single',
        // todo: update this for MFA with email text
        recommendation: "# Implement MFA with email. \n" +
            "Password Managers are a secure way to create, manage, and store passwords. They allow you to: \n" +
            "* Summarize how secure passwords are cross your organization \n" +
            "* See the health of a single user's passwords, which can help you gaugue your security and compliance posture \n" +
            "* Share passwords securely across your organization \n" +
            "\n" +
            "Relay Hawk's top two recommended password managers for businesses are 1Password and LastPass.",

        to_recommend: false,
        recommended: false,
        ranking_question: "An attacker logging into one of your employee's email accounts",
        question: 'Are all employees required to use MFA when logging into their E-mail?',
        options: [
            "Yes",
            "No",
            "I don't know"
        ],
        eliminating_options: ["Yes"],
        note: null,
    },
    {
        id: 7,
        type: 'single',
        recommendation: "implement a device update policy",
        to_recommend: false,
        recommended: false,
        ranking_question: "An employee accidentally downloading and running malware on a machine",
        question: 'What percentage of your devices have installed updates in the past 30 days?',
        options: [
            "<25%",
            "25-50%",
            "50-75%",
            ">75%",
            "I don't know",
        ],
        eliminating_options: ["50-75%", ">75%"],
        note: null,
    },
    {
        id: 8,
        type: 'single',
        recommendation: "review what systems are open to the Internet",
        to_recommend: false,
        recommended: false,
        ranking_question: "An attacker compromising a system open to the Internet that shouldn't be available.",
        question: 'Do you know what systems are open to the Internet?',
        options: [
            "Yes",
            "No",
        ],
        eliminating_options: ["Yes"],
        note: "If you cannot say for example, \"I am positive that my internal database is not open to the Internet.\" Then, the answer should be no.",
    },
    {
        id: 9,
        type: 'multi',
        recommendation: null,
        question: 'What cybersecurity services have you conducted in the past year? Select all that apply.',
        options: [
            "Phishing awareness training",
            "A vulnerability assessment",
            "A penetration test",
            "None of these",
            "I don't know",
        ],
        note: "A vulnerability assessment is an automated scan run by o security professional that identifies vulnerabilities on your network. A penetration test is an assessment run by a security professional that is not automated. It typically has a minimum time of 40 hours and the average starting cost is $10,000"
    },
];

// const views = {
//     landing: LandingPage,
//     intro: IntroPage,
//     employees: Employees,
//     itTasks: ITTasks,
//     compliance: Compliance,
//     rankings: Rankings,
//     loading: Loading,
//     results: Results,
// }

function calculate_percentage(props){
    console.log(props.questions)
    const num_of_questions = props.questions.length + 1
    const question_number = props.questionIndex + 1
    const percentage = (question_number/num_of_questions) * 100
    return `${percentage}%`
}

function getProgressWidthStyle(props) {
    return { width: calculate_percentage({...props}) };
}

function BackButton(props){
    function handleClick(){
        backOneQuestion(props.questionIndex, props.setQuestionIndex)
    }

    return (
        <div>
            {/*<BackCircle className=" hover:text-rh-neutral-800 text-green fill-current" />*/}
            <div
                className="rounded-full p-4px md:hover:bg-gray-200 border border-rh-neutral-600 cursor-pointer"
                onClick={handleClick}
            >
                <ArrowBackIcon className=" text-rh-neutral-600" />
            </div>
        </div>
    )
}

function RenderQuestion(props){

    function ProgressBar(){
        return (
            <div className="w-full bg-rh-neutral-300 rounded-full h-16px">
                <div className="bg-rh-blue-500 h-16px rounded-full" style={getProgressWidthStyle({...props})}></div>
            </div>
        )
    }

    function BackAndProgress(){
        return (
            <div className=" flex flex-row p-24px pb-[0px] gap-16px items-center w-full">
                {props.questionIndex > 0 ? <BackButton {...props} /> : null}
                <ProgressBar />
            </div>
        )
    }

    if (props.questionObj.type === 'interstitial') {
        return (
            <div className="interstitial bg-rh-neutral-200 grow w-full">
                <BackAndProgress />
                <Interstitial {...props}>
                    {/* todo: figure out how to make new lines work. */}
                    {props.questionObj.question}
                </Interstitial>
            </div>
        )
    }
    else if (props.questionObj.type === 'single') {
        return (
            <Fragment>
                <BackAndProgress />
            <SingleAnswer
                question={props.questionObj.question}
                answers={props.questionObj.options}
                note={props.questionObj.note}
                {...props}
            />
            </Fragment>
        )
    }
    else if (props.questionObj.type === 'multi') {
        return (
            <Fragment>
                <BackAndProgress />
            <MultiAnswer
                question={props.questionObj.question}
                answers={props.questionObj.options}
                note={props.questionObj.note}
                {...props}
            />
            </Fragment>
        )
    }
    return (
        <div>hello</div>
    )
}

function Rank(props){
    // Rank is always last so we hardcode width to full `w-full`
    function ProgressBar(){
        return (
            <div className="w-full bg-rh-neutral-300 rounded-full h-16px">
                <div className="bg-rh-blue-500 h-16px rounded-full w-full" ></div>
            </div>
        )
    }

    function BackAndProgress(){
        return (
            <div className=" flex flex-row p-24px pb-[0px] gap-16px items-center w-full">
                <BackButton />
                <ProgressBar />
            </div>
        )
    }

    function handleClick(question_id) {
        const updatedQuestions = props.questions.map(question => {
            if (question.id === question_id) {
                return {
                    ...question,
                    recommended: true
                }
            }
            console.log(question_id)
            return question;
        });
        props.setQuestions(updatedQuestions)
        props.setPhase("results")
    }


    // const [rankingQuestions, setRankingQuestions] = useState([])
    let rankingQuestions = [];

    for (let i = 0; i < props.questions.length; i++) {
        if (props.questions[i].to_recommend) {
            rankingQuestions.push({
                id: props.questions[i].id,
                ranking_question: props.questions[i].ranking_question,
            });
        }
    }

    // if there is only one item in the ranking questions, we set `recommended` true on that question and we do not display the ranking question
    if (rankingQuestions.length === 1) {
        handleClick(rankingQuestions[0]["id"])
    }

    // if there are zero items in rankingQuestions, we don't show ranking question and we do not set any value
    if (rankingQuestions.length === 0) {
        props.setPhase("results")
    }


    // todo: is should probably refactor `NextButton` to support a `key` value and then I could remove this
    function Button({value, children}){
            return (
                <button type="button"
                        className="rounded-md bg-white p-16px text-sm font-semibold text-rh-neutral-900 ring-1 ring-inset ring-rh-neutral-500 hover:bg-rh-neutral-200 self-stretch text-left"
                        value={value}
                        key={value}
                        onClick={() => handleClick(value)}
                            // onClick={() => nextQuestion(props.questionIndex, props.setQuestionIndex, props.setPhase, props.questions, props.setQuestions, [children])}
                >
                    {children}
                </button>
            )
        }
        return (
            <Fragment>
                <BackAndProgress />
                <div className="flex flex-col items-start p-24px grow gap-16px w-full">
                    <p>Select which scenario scares you the most</p>
                    <div className="flex flex-col items-start gap-8px self-stretch">
                        {rankingQuestions.map((answer, index) => (
                            <Button value={answer.id}>{answer.ranking_question}</Button>
                        ))}
                    </div>
                </div>
            </Fragment>
        )
    // return (
    //     <div>test</div>
    // )
}

function RenderContent(props){
    if (props.phase === "landing") {
        return (<LandingPage {...props} />)
    }
    else if (props.phase === "questionnaire") {
        return (<RenderQuestion {...props} />)
    }
    else if (props.phase === "ranking") {
        return (<Rank {...props}/>)
    }
    else if (props.phase === "results") {
        return (<Results {...props} />)
    }
}

export default function RiskAssessment() {
    // phases: landing, questionnaire, ranking, results
    const [phase, setPhase] = useState("landing")
    const [questions, setQuestions] = useState(qs)

    const [questionIndex, setQuestionIndex] = useState(0);
    const questionObj = questions[questionIndex]

    const [user, setUser] = useState(userObject)

    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsDesktop(window.innerWidth >= 800);
        };
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    function Desktop({children}){
        return (
            <div className="flex flex-col items-center w-full h-full min-h-screen">
                <div className="landing-page relative flex flex-col justify-start
            items-start box-border h-full bg-[rgba(255,255,255,1)]
            max-w-[800px] shadow-[0_4px_64px_-0px_rgba(0,0,0,0.4)] rounded-md w-full min-h-screen">
                    {children}
                </div>
            </div>
        )
    }

    function Mobile({children}){
        return (
            <div className=" flex flex-col w-full h-full min-h-screen">
                {children}
            </div>
        )
    }

    return (
        <GoogleReCaptchaProvider
            reCaptchaKey="6Ld2aJUlAAAAAJ9WEBc2bWWFG6UACwJgFKQGZHUC"
            scriptProps={{
                async: false, // optional, default to false,
                defer: false, // optional, default to false
                appendTo: 'head', // optional, default to "head", can be "head" or "body",
                nonce: undefined // optional, default undefined
            }}
            // container={{ // optional to render inside custom element
            //     element: "[required_id_or_htmlelement]",
            //     parameters: {
            //         badge: '[inline|bottomright|bottomleft]', // optional, default undefined
            //         theme: 'dark', // optional, default undefined
            //     }
            // }}
        >
            {isDesktop ? (
                <Desktop>
                    <NavBar />
                    <RenderContent
                        phase={phase}
                        setPhase={setPhase}
                        user={user}
                        setUser={setUser}
                        questionObj={questionObj}
                        questionIndex={questionIndex}
                        setQuestionIndex={setQuestionIndex}
                        questions={questions}
                        setQuestions={setQuestions}
                    />
                    <Footer />
                </Desktop>
            ) : (
                <Mobile>
                    <NavBar />
                    <RenderContent
                        phase={phase}
                        setPhase={setPhase}
                        user={user}
                        setUser={setUser}
                        questionObj={questionObj}
                        questionIndex={questionIndex}
                        setQuestionIndex={setQuestionIndex}
                        questions={questions}
                        setQuestions={setQuestions}
                    />
                    <Footer />
                </Mobile>
            )}
        </GoogleReCaptchaProvider>
    )
}
