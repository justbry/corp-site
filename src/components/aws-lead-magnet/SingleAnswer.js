import React from "react";
import NextQuestion from "@/components/aws-lead-magnet/NextQuestion";
import Note from "@/components/aws-lead-magnet/Note"
import Image from "next/image";

export default function SingleAnswer(props){
    function Button({children}){
        return (
            // note: I added the `lg:hover:bg-rh-neutral-200` because there was some weird hover bg color being carried over to the next button on mobile devices
            <button type="button"
                    className="rounded-md bg-white p-16px text-lg font-semibold text-rh-neutral-900 ring-1 ring-inset ring-rh-neutral-500 lg:hover:bg-rh-neutral-200 self-stretch text-left"
                    onClick={() => NextQuestion(props.questionIndex, props.setQuestionIndex, props.setPhase, props.questions, props.setQuestions, [children])}
            >
                {children}
            </button>
        )
    }
    return (
        // <div className="single-answer bg-white">
        //     <NavBar />
            <div className="flex flex-col items-start p-24px grow gap-16px bg-white w-full">
                <div className=" text-xl">{props.question}</div>
                <div className="flex flex-col items-start gap-8px self-stretch">
                    {props.answers.map((answer, index) => (
                        <Button key={answer}>{answer}</Button>
                    ))}
                </div>
                {props.image && props.image.length > 0 &&
                <div className=" flex flex-col w-full items-center">
                    <Image
                        src={props.image}
                        alt=""
                        width="400"
                        height="67"
                        unoptimized
                    />
                </div>
                }
                {props.note && props.note.length > 0 &&
                    <Note note={props.note}/>
                }
            </div>
    )
}