import { questions } from "../../data/questionsData";
import { useNavigate } from 'react-router-dom';

import { ArrowLeft } from 'lucide-react';



export default function Results({ answers }) {
  const navigate = useNavigate();

  const score = {};

  questions.forEach((q) => {
    if (!q.weight) return;
    const val = answers[q.id];
    if (!score[q.area]) score[q.area] = 0;
    score[q.area] += q.weight[val] || 0;
  });

  const level = (v) => {
    if (v >= 7) return "Alto";
    if (v >= 4) return "Médio";
    return "Baixo";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-blue-500 flex items-center justify-center p-4">
      <div className="max-w-xl mx-auto mt-10 bg-white p-6 rounded shadow space-y-4">
       <h2 className="text-xl font-bold">Diagnóstico</h2>

        {Object.entries(score).map(([area, val]) => (
        <div key={area} className="border p-3 rounded">
          <p className="font-semibold capitalize">{area}</p>
          <p>Nível: {level(val)}</p>
        </div>
      ))}

      <div className="mt-4 text-sm text-gray-600">
        Recomendação: foco em listas direcionadas e simulados progressivos.
      </div>

        <button
        onClick={() => navigate('/student')}
        className="mb-4 flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
        >
          <ArrowLeft size={20} />
        Voltar ao Dashboard
        </button>

      </div>
    </div>
  );
}
