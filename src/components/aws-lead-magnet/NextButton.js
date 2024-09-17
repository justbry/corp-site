import NextQuestion from "@/components/aws-lead-magnet/NextQuestion";
import Button from "@/components/button";
import React, {useEffect} from "react";

export default function NextButton({questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer, text = "Next"  }){
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            NextQuestion(questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer);
        }
    };

     useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);

        // Clean up event listener when component unmounts
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer]);


    return (
        <Button className=" md:w-[100px] w-full" onClick={() => NextQuestion(questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer)}>
            {text}
        </Button>
    )
}