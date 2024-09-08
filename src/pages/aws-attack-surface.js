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
import yaml from 'js-yaml';
import Head from "next/head";
import AWSIntro from "@/components/lead-magnet/aws-intro";
import AWSSetup from "@/components/lead-magnet/aws-setup";



// for now we will only store the email. There is likely a future that we store more things like responses from other APIs (e.g. have i been pwn)
const userObject = {
    "email": "",
    "submission_id": "",
    "submission_time": "",
}



function HandleContactSubmission(props) {
    fetch("https://tlmqd7ic4e.execute-api.us-east-1.amazonaws.com/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            form: props.form,
            email: props.email,
            recaptcha_token: props.recaptchaToken
        })
    })
        .then(response => response.json())
        .then(data => {
            return data
        })
        .catch(error => {
            console.error(error);
        });
}

function Footer(props){
    return (
        <div className=" bg-rh-blue-900 flex flex-col p-24px text-white text-xs md:text-base gap-[12px] w-full">
            <div>Copyright 2024 Relay Hawk, Inc.</div>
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
                updatedQuestions[questionIndex] = {...updatedQuestions[questionIndex], to_recommend: false}
            } else {
                updatedQuestions[questionIndex] = {...updatedQuestions[questionIndex], to_recommend: true}
            }
        }
        else {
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
                <div className="flex flex-col gap-16px  items-start p-32px bg-white rounded grow self-stretch md:text-xl" >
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
            <p>Thank you for taking the time to secure your AWS account. I have reviewed hundreds of AWS accounts and many companies do not have the basics covered. This setup is simple. You will grant Relay Hawk read-only access to your AWS account. That's it. Then we will review your systems and create a report for you to review. Ready to get started?</p>
        </Interstitial>
    )
}


function Note(props){
    return (
        <div className="notes flex flex-row items-start p-16px w-full gap-16px bg-rh-neutral-200 rounded-md self-stretch text-md md:text-xl">
            {props.note}
        </div>
    )
}

function SingleAnswer(props){
    function Button({children}){
        return (
            // note: I added the `lg:hover:bg-rh-neutral-200` because there was some weird hover bg color being carried over to the next button on mobile devices
            <button type="button"
                    className="rounded-md bg-white p-16px text-sm md:text-xl font-semibold text-rh-neutral-900 ring-1 ring-inset ring-rh-neutral-500 lg:hover:bg-rh-neutral-200 self-stretch text-left"
                    onClick={() => nextQuestion(props.questionIndex, props.setQuestionIndex, props.setPhase, props.questions, props.setQuestions, [children])}
            >
                {children}
            </button>
        )
    }
    return (
        // <div className="single-answer bg-white">
        //     <NavBar />
            <div className="flex flex-col items-start p-24px grow gap-16px bg-white w-full">
                <div className=" text-lg md:text-2xl">{props.question}</div>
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

function TextAnswer(props){

    const [textResponse, setTextResponse] = useState('');

    const handleInputChange = (event) => {
        const { value } = event.target;
        setTextResponse(value);
    };

    return (
        <div className="flex flex-col items-start p-24px grow gap-16px">
            <div className="flex flex-col gap-16px  items-start p-32px bg-white rounded grow self-stretch md:text-xl">
                {props.question}
                <input type="text" name="textResponse" id="textResponse"
                       className="rounded-md w-[100%] px-3.5 py-2.5 "
                       value={textResponse}
                       onChange={handleInputChange}
                />
            </div>

            {props.note && props.note.length > 0 &&
                    <Note note={props.note}/>
                }

            {/*<NextButton q_answer={null} {...props}/>*/}
            <NextButton
                questionIndex={props.questionIndex}
                setQuestionIndex={props.setQuestionIndex}
                setPhase={props.setPhase}
                questions={props.questions}
                setQuestions={props.setQuestions}
                q_answer={textResponse}
            />
        </div>
    )
}

// Component map
const componentMap = {
    awsintro: AWSIntro,
    awssetup: AWSSetup,
};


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
                <div className=" text-lg md:text-2xl">{props.question}</div>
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
    const buttonClasses = `rounded-md p-16px text-sm md:text-xl font-semibold text-rh-neutral-900 self-stretch text-left ${
        isSelected
            ? "bg-rh-blue-300 text-rh-blue-900 md:hover:bg-rh-blue-600 hover:text-white ring-1 ring-inset ring-rh-blue-500"
            : "bg-white lg:hover:bg-rh-neutral-200 ring-1 ring-inset ring-rh-neutral-500"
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
    const listItemsArray = ["Logging into your AWS account", "Reviewing AWS resources", "Uncomplicating AWS... this may take a while"];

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
                    <div className=" text-lg md:text-2xl">All of your work is done! Now sit back and let us crunch on some data! This should take less than 15 seconds.</div>
                    <ul className=" list-disc pl-16px">
                        {listItems.map(item => (
                            <li className=" text-lg md:text-2xl" key={item}>{item}</li>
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
                <div className=" flex flex-col justify-start items-start gap-2.5 w-[100%] p-6 box-border">
                    <p className="  border-[#2b333bff] text-4xl md:text-6xl leading-[122%]  font-objektiv mk1  font-[800] text-rh-neutral-900">
                        AWS is complicated.
                    </p>
                    <p className="  border-[#2b333bff] text-2xl md:text-4xl leading-[122%]  font-objektiv mk1 text-rh-neutral-900">
                        Understanding whether you're vulnerable to attack doesn't have to be.
                    </p>
                </div>
                <div
                    className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-rh-neutral-900">
                    {/*<div className=" flex flex-row justify-start items-start gap-2.5 w-[100%] box-border  bg-[rgba(35,31,32,1)]">*/}
                <div className=" flex flex-col justify-start items-start gap-16px w-[100%] h-[100%] p-6 box-border">
                    <p className="  border-[#ffffffff] text-lg md:text-3xl  leading-[122%]  font-objektiv mk1  font-[500] text-white">
                        Review your AWS attack surface in under 5 minutes.
                    </p>
                    <p className="font-objektiv text-white">
                    Many AWS accounts have systems exposed to the internet that shouldn't be. Hackers target these vulnerabilities to break into your systems. Relay Hawk identifies your attack surface and alerts you of changes before the hackers strike.
                    </p>
                    <Box className=" flex flex-col justify-start items-start gap-2 mt-8px md:gap-16px w-[100%] box-border" component="form" onSubmit={handleSubmit(onSubmit)}>
                        <div className="relative w-[100%]">
                            <label htmlFor="email"
                                   className="absolute -top-2 md:-top-3 left-2 inline-block bg-rh-neutral-900 px-1 text-xs md:text-base font-medium text-white">E-mail</label>
                            <input type="email" inputMode="email" name="email" id="email"
                                   className="block w-full rounded-md border-0 py-1.5 md:py-16px text-rh-neutral-100 shadow-sm ring-1 ring-inset ring-rh-neutral-300 placeholder:text-rh-neutral-400 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 sm:text-xl sm:leading-6 bg-rh-neutral-900"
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
                        <Button
                            type="submit"
                            data-dd-action-name="lead-magnet-start"
                        >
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
                <div className=" flex flex-col justify-center items-start gap-4 md:gap-32px w-[100%] box-border">
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border ">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A296?alt=media&token=b483c637-46b9-4ca7-b321-1ebd535533ea"
                            alt="Not Found"
                            className=" w-48px md:w-64px h-[100%]"
                        />
                        <p className="  border-[#393f49ff] text-base md:text-2xl  leading-[150%]  font-objektiv mk1  font-[400]">
                            Protect your company from ransomware
                        </p>
                    </div>
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A301?alt=media&token=95cac9c1-62c9-4146-b712-b10f5f09da62"
                            alt="Not Found"
                            className=" w-48px md:w-64px h-[100%]"
                        />
                        <p className="  border-[#393f49ff] text-base md:text-2xl  leading-[150%]  font-objektiv mk1  font-[400]">
                            Secure your AWS infrastructure
                        </p>
                    </div>
                    <div className=" flex flex-row justify-start items-center gap-4 w-[100%] box-border">
                        <img
                            src="https://firebasestorage.googleapis.com/v0/b/unify-v3-copy.appspot.com/o/l1hjfv5cx7-43%3A310?alt=media&token=1b2ad903-0099-4de5-b332-a24357c16b37"
                            alt="Not Found"
                            className=" w-48px md:w-64px h-[100%]"
                        />
                        <p className="  border-[#393f49ff] text-base md:text-2xl  leading-[150%]  font-objektiv mk1  font-[400]">
                            Meet SOC2 Type II and ISO 27001 requirements
                        </p>
                    </div>
                </div>
            </div>
            </Fragment>
    )
}

function RequestMoreInfo(props){
    const [clicked, setClicked] = useState(false);

    const { executeRecaptcha } = useGoogleReCaptcha();
    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
            console.log('Execute recaptcha not yet available');
            return;
        }

        const recaptchaToken = await executeRecaptcha('UserStartLeadMagnet');
        return recaptchaToken
    }, [executeRecaptcha]);

    const handleClick = () => {
        setClicked(true);
        handleReCaptchaVerify()
            .then(recaptchaToken=> {
                HandleContactSubmission( {
                    form: "lead-magnet-request-more-information",
                    email: props.user.email,
                    recaptchaToken: recaptchaToken
                } )
            })
    };

    return (
        <div className=" text-center">
            {clicked ? (
                <div className="text-center" >We will contact you with more information. You can also <a href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" className=" underline" target="_blank" rel="noopener noreferrer">schedule a call</a> with Relay Hawk.</div>
            ) : (
                <div
                    className="text-center underline"
                    data-dd-action-name="lead-magnet-click-cta"
                    onClick={handleClick}
                >
                    {props.children}
                </div>
            )}
        </div>
    )
}

function RequestAssistance(props){
    const [clicked, setClicked] = useState(false);

    const { executeRecaptcha } = useGoogleReCaptcha();
    const handleReCaptchaVerify = useCallback(async () => {
        if (!executeRecaptcha) {
            console.log('Execute recaptcha not yet available');
            return;
        }

        const recaptchaToken = await executeRecaptcha('UserStartLeadMagnet');
        return recaptchaToken
    }, [executeRecaptcha]);

    const handleClick = () => {
        setClicked(true);
        handleReCaptchaVerify()
            .then(recaptchaToken=> {
                HandleContactSubmission( {
                    form: "lead-magnet-request-assistance",
                    email: props.user.email,
                    recaptchaToken: recaptchaToken
                } )
            })
    };
    return (
        <div className=" flex">
            {clicked ? (
                <div className="text-center text-rh-neutral-800 grow" >We will reach out to you with more information on this recommendation. You can also <a href="https://meetings.hubspot.com/justin-massey/relay-hawk-intro" className=" underline" target="_blank" rel="noopener noreferrer">schedule a 30-minute meeting</a> to discuss this recommendation with Relay Hawk at no cost to you.</div>
                ) : (
                <button type="button"
                        className="rounded-md bg-white p-16px text-sm font-semibold text-rh-blue-500 ring-1 ring-inset ring-rh-neutral-500 hover:bg-rh-neutral-200 self-stretch grow"
                        onClick={handleClick}
                        data-dd-action-name="lead-magnet-click-cta"
                >
                    {props.children}
                </button>
                )}
        </div>
    )
}

function Results(props) {
    const [loading, setLoading] = useState(true)
    let secure_as_peers = false

    let question = ""

    if (props.questions.find(question => question.recommended === true)){
        question = props.questions.find(question => question.recommended === true)
    }
    else {
        question = {
            id: 0,
            recommendation: "# Conduct a risk assessment\n" +
                "\n" +
                "Congratulations! Your business is already practicing the following minimum best practices for a small business:\n" +
                "\n" +
                "* Provide a password manager for all employees\n" +
                "* Implement two-factor authentication on critical systems\n" +
                "* Update systems regularly\n" +
                "* Review Internet-facing services\n" +
                "\n" +
                "Security is a never-ending process, and you should keep up the great work. One way to identify areas for improvement is to conduct a risk assessment. There are various ways to conduct risk assessments, but you should pick one that is simple to use, measurable to track improvements over time, and prioritizes what you should focus on. Relay Hawk prefers the [risk decomposition](https://magoo.medium.com/a-risk-decomposition-walkthrough-678df4b9b2fc) method. \n" +
                "\n" +
                "If conducting a risk assessment by yourself seems overwhelming, Relay Hawk can help you through the process and identify what security improvements you should prioritize today.",
            to_recommend: true,
            recommended: true,
        }
        secure_as_peers = true
    }

    const { data: matterData, content } = matter(question.recommendation);

    function send_to_rh() {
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
                //    todo: set response id in user object
            })
            .catch(error => {
                console.error(error);
            });
    }
    if (!props.resultsSent) {
        props.setResultsSent(true)
        send_to_rh()
    }


    const customRenderers = {
        h1: ({children}) => <h1 className=" text-xl text-rh-neutral-800">{children}</h1>,
        ul: ({children}) => <ul className=" list-disc pl-16px">{children}</ul>,
        li:({children}) => <li className=" text-rh-neutral-700">{children}</li>,
        p: ({children}) => <p className=" text-rh-neutral-700">{children}</p>,
        a: ({children, href}) => <a className="text-rh-blue-500 hover:text-rh-blue-700" href={href} target="_blank">{children}</a>,
        ol: ({children}) => <ol className=" list-decimal pl-16px">{children}</ol>
    }


    function RenderMarkdown(props) {
        return(
            <ReactMarkdown
                children={props.content}
                components={customRenderers}
                breaks={true}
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

    function ScorecardHeader(props){
        if (secure_as_peers===true) {
            return (<div className=" rectangle h-12px bg-rh-blue-300 rounded-t" />)
        }
        else {
            return (<div className=" rectangle h-12px bg-rh-red-400 rounded-t" />)
        }
    }

    const HubSpotMeetingsEmbed = () => {
      useEffect(() => {
        // Create a script element
        const script = document.createElement('script');
        script.src = "https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js";
        script.type = "text/javascript";
        script.async = true;

        // Append the script to the document body
        document.body.appendChild(script);

        // Cleanup the script on component unmount
        return () => {
          document.body.removeChild(script);
        };
      }, []);

      // todo: populate firstname and email with the HTTP params
      // const hubspotUrl = `https://meetings.hubspot.com/justin-massey/aws-security-review?embed=true&firstname=${encodeURIComponent(firstName)}&email=${encodeURIComponent(email)}`;


      return (
        <div className="meetings-iframe-container" data-src="https://meetings.hubspot.com/justin-massey/aws-security-review?embed=true"></div>
      );
    };

    function ScorecardLevel(props) {
        if (props.secure_as_peers===true) {
            return (
                <div className=" flex flex-col rounded">
                    <div className=" bg-rh-blue-300 rounded-t px-24px pt-24px pb-12px text-5xl md:text-6xl font-extrabold">More Secure</div>
                    <div className=" bg-rh-blue-100 rounded-b px-24px pt-12px pb-16px font-bold">than companies similar to your size</div>
                </div>
            )
        }
        else return (
            <div className=" flex flex-col rounded">
                <div className=" bg-rh-red-400 rounded-t px-24px pt-24px pb-12px text-5xl md:text-6xl font-extrabold">Less Secure</div>
                <div className=" bg-rh-red-200 rounded-b px-24px pt-12px pb-16px font-bold">than companies similar to your size</div>
            </div>
        )
    }

    function Scorecard(){
        return (
            <div className=" flex flex-col flex-start shadow-[0_4px_24px_-0px_rgba(0,0,0,0.2)]">
                <div>
                    <ScorecardHeader secure_as_peers={secure_as_peers}/>
                    <div className=" flex flex-col flex-start p-16px gap-24px grow">
                        <ScorecardLevel secure_as_peers={secure_as_peers} />
                        <div className="  text-rh-blue-500 uppercase text-sm tracking-[.07em]">Your top recommendation</div>
                        <RenderMarkdown content={content}/>
                        <RequestAssistance {...props} >Request Assistance From Relay Hawk</RequestAssistance>
                    </div>
                    {/* todo: add a "See what else Relay Hawk found about your company" if I have time */}
                </div>
            </div>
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
            <div className="scorecard flex flex-col p-24px flex-start grow gap-32px ">
                <div>
                    <p>Relay Hawk is analyzing your attack surface now.</p>
                    <p>Schedule a meeting to review what an attacker can see from the outside.</p>
                    <HubSpotMeetingsEmbed />
                </div>

                {/*<Scorecard {...props} />*/}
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
                            Did I leave a port open to the Internet that I shouldn't have?
                        </div>
                        <QuoteLeft className=" relative left-[30px] top-[-28px]" />
                    </div>
                    {/*<div className=" relative top-[-10px]">*/}
                    <div className=" relative flex flex-row-reverse grow">
                        {/* todo: the right quote bubble should be shifted 10 pixels to the right off screen. I can't figure out how to make it offscreen without increasing the width of the page. Leaving it like this for now.*/}
                        {/*<div className=" relative left-[8px] flex flex-col w-[263px] h-[150px]">*/}
                        <div className=" relative flex flex-col w-[263px] h-[150px]">
                            <div className=" bg-white rounded-[8px] p-24px">
                                Can someone access the objects in my S3 bucket?
                            </div>
                            <QuoteRight className=" relative left-[180px] top-[-28px]" />
                        </div>
                    {/*</div>*/}
                    </div>
                    <div>
                        <div className=" relative top-[-10px] left-[16px] flex flex-col w-[263px] ">
                            <div className=" bg-white rounded-[8px] p-24px">
                                What should I prioritize fixing today?
                            </div>
                            <QuoteLeft className=" relative left-[30px] top-[-28px]" />
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div className=" flex flex-col gap-24px grow text-white px-24px pb-24px">
                    <div className= "text-xl">
                        Relay Hawk identifies security risks with your AWS infrastructure. We will work with you to identify the fixes, remediate the issues, and reduce the likelihood of a successful cybersecurity attack.
                    </div>
                    <div className=" flex grow">
                        <div className=" flex grow">
                            <a className=" grow" href="https://meetings.hubspot.com/justin-massey/demo-15-minute" target="_blank" rel="noopener noreferrer">
                                <div className=" flex grow">
                                <button type="button"
                                        className=" grow rounded-md bg-rh-green-400 px-3 py-2 text-sm text-rh-neutral-900 shadow-sm hover:bg-rh-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-green-500 grow"
                                        data-dd-action-name="lead-magnet-click-cta"
                                >
                                    Schedule a call to review your attack surface
                                </button>
                                </div>
                            </a>
                        </div>
                    </div>
                    <RequestMoreInfo {...props}>Request More Information</RequestMoreInfo>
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

                <button
                    className="rounded-md bg-rh-blue-500 w-[100%] px-3.5 py-2.5 text-sm text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                    data-dd-action-name="lead-magnet-click-cta"
                >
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

function calculate_percentage(props){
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
    else if (props.questionObj.type === 'component') {
        const DynamicComponent = componentMap[props.questionObj.component];

        const getVariableValue = (reference) => {
            const [id, field] = reference.split('.'); // E.g., "14.answer" => ["14", "answer"]
            const referencedQuestion = props.questions.find(q => q.id === parseInt(id, 10));
            return referencedQuestion ? referencedQuestion[field] : null;
        };

        const gatherVariablesAsProps = (variables) => {
            const variableProps = {};
            Object.keys(variables).forEach(variable => {
                const reference = variables[variable];
                variableProps[variable] = getVariableValue(reference);
            });
            return variableProps;
        };

        // todo: figure out something better to do
        if (!DynamicComponent) {
            return <div>Component not found.</div>;
        }

        const variableProps = props.questionObj.variables ? gatherVariablesAsProps(props.questionObj.variables) : {};


        // Render the component with props
        return (
            <Fragment>
                <BackAndProgress/>
                <div
                    className="flex flex-col gap-16px  items-start p-32px bg-white rounded grow self-stretch md:text-xl">
                    <DynamicComponent {...variableProps} {...props} />
                    <NextButton
                        questionIndex={props.questionIndex}
                        setQuestionIndex={props.setQuestionIndex}
                        setPhase={props.setPhase}
                        questions={props.questions}
                        setQuestions={props.setQuestions}
                        q_answer={null}
                    />
                </div>
            </Fragment>
    );
    }
    else if (props.questionObj.type === 'text') {
        return (
            <Fragment>
                <BackAndProgress />
            <TextAnswer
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
                        className="rounded-md bg-white p-16px text-sm md:text-xl font-semibold text-rh-neutral-900 ring-1 ring-inset ring-rh-neutral-500 hover:bg-rh-neutral-200 self-stretch text-left"
                        value={value}
                        key={value}
                        data-dd-action-name="lead-magnet-complete"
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
                    <div className="text-lg md:text-2xl">Select which scenario scares you the most</div>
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
    const [resultsSent, setResultsSent] = useState(false)
    const [phase, setPhase] = useState("landing")
    const [questions, setQuestions] = useState([])
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch('aws_attack_surface.yaml');
                const text = await response.text();
                const data = yaml.load(text);
                setQuestions(data);
            } catch (error) {
                console.log(error);
            }
        };
        fetchData();
    }, []);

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
        >
            <Head>
                <title>Discover the Top Cybersecurity Priority to Protect Your Business</title>
                <link rel="canonical" href="https://www.relayhawk.com/discover-your-top-cybersecurity-priority" />
                <meta name="title" property="og:title" content="Discover the Top Cybersecurity Priority to Protect Your Business" />
                <meta name="description" property="og:description" content="In under 5 minutes, you can receive a personalized cybersecurity recommendation." />
                <meta name="url" property="og:url" content="https://www.relayhawk.com/discover-your-top-cybersecurity-priority" />
                <meta name="image" property="og:image" content="https://www.relayhawk.com/images/discover-the-top-cybersecurity-priority.png" />
                <meta name="type" property="og:website" content="website" />

                {/* twitter information */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:site" content="@relay_hawk" />
                <meta name="twitter:title" content="Discover the Top Cybersecurity Priority to Protect Your Business" />
                <meta name="twitter:description" content="In under 5 minutes, you can receive a personalized cybersecurity recommendation." />
                <meta name="twitter:image" content="https://www.relayhawk.com/images/discover-the-top-cybersecurity-priority.png" />
            </Head>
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
                        resultsSent={resultsSent}
                        setResultsSent={setResultsSent}
                        isDesktop={isDesktop}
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
                        resultsSent={resultsSent}
                        setResultsSent={setResultsSent}
                        isDesktop={isDesktop}
                    />
                    <Footer />
                </Mobile>
            )}
        </GoogleReCaptchaProvider>
    )
}
