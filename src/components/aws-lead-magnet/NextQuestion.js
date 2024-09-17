export default function NextQuestion(questionIndex, setQuestionIndex, setPhase, questions, setQuestions, q_answer) {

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