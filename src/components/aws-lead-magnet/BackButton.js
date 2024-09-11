import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import React from "react";


function backOneQuestion(questionIndex, setQuestionIndex) {
    const previousIndex = questionIndex - 1 ;
    setQuestionIndex(previousIndex)
}

export default function BackButton(props){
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