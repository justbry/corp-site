import React, {useState} from "react";
import NextButton from "@/components/aws-lead-magnet/NextButton";
import Image from "next/image";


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

export default function MultiAnswer(props) {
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
    );
}