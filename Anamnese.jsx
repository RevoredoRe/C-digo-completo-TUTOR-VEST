import { useState } from "react";
import { questions } from "../../data/questionsData";
import QuestionsCard from "../../components/common/QuestionsCard";
import Results from "../../components/common/Results";


export default function Anamnese() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finish, setFinish] = useState(false);

  const current = questions[step];

  const handleChange = (val) => {
    setAnswers((prev) => ({ ...prev, [current.id]: val }));
  };

  const next = () => {
    if (step + 1 < questions.length) setStep(step + 1);
    else setFinish(true);
  };

  if (finish) return <Results answers={answers} />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center p-4">

    
    <div className="w-full max-w-3xl min-h-[50vh] mx-auto mt-10 bg-white p-8 rounded shadow space-y-6">

      <p className="text-sm text-gray-500">
        Pergunta {step + 1} de {questions.length}
      </p>

      <h2 className="text-lg font-semibold">{current.label}</h2>

      <QuestionsCard
        question={current}
        value={answers[current.id]}
        onChange={handleChange}
      />

      <button
        onClick={next}
        disabled={!answers[current.id]}
        className="w-full bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
      >
        {step + 1 === questions.length ? "Finalizar" : "Próxima"}
      </button>
    </div>
    </div>
  );
}
