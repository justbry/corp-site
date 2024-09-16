import React, {useState} from "react";
import NextButton from "@/components/aws-lead-magnet/NextButton";
import Note from "@/components/aws-lead-magnet/Note";
import Image from "next/image";

export default function TextAnswer(props){

    const [textResponse, setTextResponse] = useState('');

    const handleInputChange = (event) => {
        const { value } = event.target;
        setTextResponse(value);
    };

    return (
        <div className="flex flex-col items-start p-24px grow gap-16px">
            <div className="flex flex-col gap-16px items-start py-32px bg-white rounded self-stretch text-xl">
                {props.question}
                <input type="text" name="textResponse" id="textResponse"
                       className="rounded-md w-[100%] px-3.5 py-2.5 "
                       value={textResponse}
                       onChange={handleInputChange}
                />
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