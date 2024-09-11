import React from "react";
import NextButton from "@/components/aws-lead-magnet/NextButton";

export default function Interstitial(props){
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