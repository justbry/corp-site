import React, {useState} from "react"
import Box from "@mui/material/Box";
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LogoWhite from "@/components/logo-horizontal-white.svg";
import Button from "@/components/button";

function nextView(view, setView) {
    const viewKeys = Object.keys(views);
    const currentIndex = viewKeys.indexOf(view);
    const nextIndex = currentIndex + 1;
    if (nextIndex >= viewKeys.length) {
        // If the current view is the last one, do not change the view
        console.log('cannot change view. you are already at the last view')
    } else {
        console.log(viewKeys[nextIndex])
        setView(viewKeys[nextIndex]);
    }
}

function NextButton({view, setView, text = "Next"  }){
    return (
        <Button onClick={() => nextView(view, setView)}>
            {text}
        </Button>
    )
}

function NavBar({help}){
    return (
        <Box className="flex w-[100%] h-[80px] bg-rh-blue-500">
            <Box className="flex flex-row justify-start items-start w-[100%] box-border">
                <Box className="w-[200px] relative left-[32px] top-[calc(50%-32px/2)] grow">
                    <LogoWhite className="h-[32px]"  />
                </Box>
                {help ? (
                    <Box className="w-[40px] relative right-[32px] h-[32px] top-[calc(50%-32px/2)]">
                        <HelpOutlineIcon className="text-[32px] text-white" />
                    </Box>
                ) : null}
            </Box>

        </Box>

    )
}

function Interstitial(props){
    return (
        <div className="interstitial bg-rh-neutral-200">
            <NavBar />
            <div className="flex flex-col items-start p-24px grow gap-16px">
                <div className="flex flex-col gap-16px  items-start p-32px bg-white rounded grow self-stretch" >
                    {props.children}
                </div>
                <NextButton view={props.view} setView={props.setView}/>
            </div>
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

function SingleAnswer(props){
    function Button({children}){
        return (
            <button type="button"
                    className="rounded-md bg-white p-16px text-sm font-semibold text-rh-neutral-900 ring-1 ring-inset ring-rh-neutral-500 hover:bg-rh-neutral-200 self-stretch text-left"
                    onClick={() => nextView(props.view, props.setView)}
            >
                {children}
            </button>
        )
    }
    return (
        <div className="single-answer bg-white">
            <NavBar />
            <div className="flex flex-col items-start p-24px grow gap-16px">
                <p>{props.question}</p>
                <div className="flex flex-col items-start gap-8px self-stretch">
                    {props.answers.map((answer, index) => (
                        <Button key={answer}>{answer}</Button>
                    ))}
                </div>
            </div>
        </div>
    )
}

function MultiAnswer(props){
    function PressableButton({children}){
        const [isPressed, setIsPressed] = useState(false);
        const togglePressed = () => setIsPressed(!isPressed);
        const buttonClasses = `rounded-md p-16px text-sm font-semibold text-rh-neutral-900 self-stretch text-left ${
            isPressed
                ? "bg-rh-blue-300 text-rh-blue-900 hover:bg-rh-blue-600 hover:text-white ring-1 ring-inset ring-rh-blue-500"
                : "bg-white hover:bg-rh-neutral-200 ring-1 ring-inset ring-rh-neutral-500"
        }`;

        return (
            <button type="button"
                    className={buttonClasses}
                    onClick={togglePressed}
            >
                {children}
            </button>
        )
    }
    return (
        <div className="single-answer bg-white">
            <NavBar />
            <div className="flex flex-col items-start p-24px grow gap-16px">
                <p>{props.question}</p>
                <div className="flex flex-col items-start gap-8px self-stretch">
                    {props.answers.map((answer, index) => (
                        <PressableButton key={answer}>{answer}</PressableButton>
                    ))}
                </div>
                <NextButton />
            </div>
        </div>
    )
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

function LandingPage(props){
    return (
        <div className="landing-page relative flex flex-col justify-start items-start h-[988.47px] box-border  bg-[rgba(255,255,255,1)]">
            <NavBar />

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
                    <Box className=" flex flex-col justify-start items-start gap-2 w-[100%] box-border" component="form">
                        <div className="relative w-[100%]">
                            <label htmlFor="name"
                                   className="absolute -top-2 left-2 inline-block bg-rh-neutral-900 px-1 text-xs font-medium text-white">E-mail</label>
                            <input type="text" name="name" id="name"
                                   className="block w-full rounded-md border-0 py-1.5 text-rh-neutral-100 shadow-sm ring-1 ring-inset ring-rh-neutral-300 placeholder:text-rh-neutral-400 focus:ring-2 focus:ring-inset focus:ring-rh-blue-400 sm:text-sm sm:leading-6 bg-rh-neutral-900"
                                   placeholder="user@contoso.com" />
                        </div>
                        <NextButton view={props.view} setView={props.setView}  text="Get Started" />
                    </Box>
                </div>
            </div>
            <div className=" flex flex-col justify-start items-start gap-6 w-[100%] p-6 box-border">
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
        </div>
    )
}

// Views is a map with the key being the friendly name of a view and the key being the component name for the view
// Order matters. When the `nextView` function is called, it goes to the next view in this map.
const views = {
    landing: LandingPage,
    intro: IntroPage,
    employees: Employees,
    itTasks: ITTasks,
    compliance: Compliance
}

export default function RiskAssessment() {
    const [view, setView] = useState("landing");
    const ViewComponent = views[view];

    return (
        <div>
            <ViewComponent view={view} setView={setView} />
        </div>
    )
}
