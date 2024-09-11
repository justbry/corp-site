import NextQuestion from "@/components/aws-lead-magnet/NextQuestion";
import Button from "@/components/button";
import React from "react";

export default function NextButton({questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer, text = "Next"  }){
    return (
        <Button className=" md:w-[100px] w-full" onClick={() => NextQuestion(questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer)}>
            {text}
        </Button>
    )
}