import { useQuiz } from "../context/quizContext";

function Question() {
  const { question } = useQuiz();
  return (
    <div>
      <h4>{question.question}</h4>
      <div className="options">
        {question.options.map((option, index) => (
          <Button question={question} key={option} op={option} index={index} />
        ))}
      </div>
    </div>
  );
}

function Button({ question, op, index }) {
  const { answer, dispath } = useQuiz();
  const hasAnswered = answer !== null;
  return (
    <button
      className={`btn btn-option ${index === answer ? "answer" : ""} ${
        hasAnswered
          ? index === question.correctOption
            ? "correct"
            : "wrong"
          : ""
      }`}
      onClick={() => dispath({ type: "newAnswer", payLoad: index })}
      disabled={hasAnswered}
    >
      {op}
    </button>
  );
}
export default Question;
