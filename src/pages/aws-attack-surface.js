import React, {createElement, useEffect, useState, Fragment, useCallback } from "react"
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
import AWSIntro from "@/components/aws-lead-magnet/aws-intro";
import AWSSetup from "@/components/aws-lead-magnet/aws-setup";
import BaseLayout from "@/components/BaseLayout";
import Hero from "@/components/aws-lead-magnet/Hero";
import ValueProps from "@/components/aws-lead-magnet/ValueProps";
import {Container} from "@/components/aws-lead-magnet/Container";
import TextAnswer from "@/components/aws-lead-magnet/TextAnswer";
import BackButton from "@/components/aws-lead-magnet/BackButton";
import NextButton from "@/components/aws-lead-magnet/NextButton";
import SingleAnswer from "@/components/aws-lead-magnet/SingleAnswer";
import Interstitial from "@/components/aws-lead-magnet/Interstitial";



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

// Component map
const componentMap = {
    awsintro: AWSIntro,
    awssetup: AWSSetup,
};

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
                    <div className=" prose-xl">All of your work is done! Now sit back and let us crunch on some data! This should take less than 15 seconds.</div>
                    <ul className=" list-disc pl-16px">
                        {listItems.map(item => (
                            <li className=" prose-xl" key={item}>{item}</li>
                        ))}
                    </ul>
                </div>
            </div>
    );
}

function LandingPage(props){
    return (
            <Fragment>
                <Hero {...props} />
                <ValueProps />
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
                <div className="text-center" >We will contact you with more information. You can also <a href="https://meetings.hubspot.com/justin-massey/aws-security-review" className=" underline" target="_blank" rel="noopener noreferrer">schedule a call</a> with Relay Hawk.</div>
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

    setTimeout(() => {
        setLoading(false);
    }, 8000);

    if (loading) {
        return <Loading />
    }
    else return (
        <div className=" w-full">
            <div className="scorecard flex flex-col p-24px flex-start grow gap-32px ">
                <div className=" prose-xl">
                    <p>Relay Hawk is analyzing your AWS Account for security issues.</p>
                    <p>Schedule a meeting to review what we discovered.</p>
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
                <a className=" grow" href="https://meetings.hubspot.com/justin-massey/aws-security-review" target="_blank" rel="noopener noreferrer">

                <button
                    className="rounded-md bg-rh-blue-500 w-[100%] px-3.5 py-2.5 text-sm text-white shadow-sm hover:bg-rh-blue-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rh-blue-500"
                    data-dd-action-name="lead-magnet-click-cta"
                >
                    Schedule a call to review your AWS security issues.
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
            <Container className="pb-16 w-[800px]">
                <BackAndProgress />
                <SingleAnswer
                    question={props.questionObj.question}
                    answers={props.questionObj.options}
                    note={props.questionObj.note}
                    {...props}
                />
            </Container>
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
            <Container className="pb-16 w-[800px]">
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
            </Container>
    );
    }
    else if (props.questionObj.type === 'text') {
        return (
            <Container className="pb-16 w-[800px]">
                <BackAndProgress />
                <TextAnswer
                    question={props.questionObj.question}
                    answers={props.questionObj.options}
                    note={props.questionObj.note}
                    {...props}
                />
            </Container>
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

function RenderContent(props){
    if (props.phase === "landing") {
        return (<LandingPage {...props} />)
    }
    else if (props.phase === "questionnaire") {
        return (<RenderQuestion {...props} />)
    }
    else if (props.phase === "results") {
        return (<Results {...props} />)
    }
}

export default function AwsAttackSurfaceLandingPage() {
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

    const title = "Identify AWS security issues in under 5 minutes"
    const url = "https://www.relayhawk.com/aws-attack-surface"
    const description = "AWS is complicated. Understanding whether you're vulnerable to attack shouldn't be."
    const image = "https://www.relayhawk.com/images/aws-security-issues.png"

    return (
        <BaseLayout url={url} description={description} title={title} image={image} isLandingPage={true}>
            <GoogleReCaptchaProvider
                reCaptchaKey="6Ld2aJUlAAAAAJ9WEBc2bWWFG6UACwJgFKQGZHUC"
                scriptProps={{
                    async: false, // optional, default to false,
                    defer: false, // optional, default to false
                    appendTo: 'head', // optional, default to "head", can be "head" or "body",
                    nonce: undefined // optional, default undefined
                }}
            >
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
            </GoogleReCaptchaProvider>
        </BaseLayout>
    )
};