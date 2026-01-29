export default function QuestionsCard({ question, value, onChange }) {
  const base = "w-full border rounded   px-3 py-2";

  if (question.type === "text")
    return (
      <input
        className={base}
        placeholder={question.placeholder}
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
      />
    );

  if (question.type === "select")
    return (
      <select className={base} value={value || ""} onChange={(e) => onChange(e.target.value)}>
        <option value="">Selecione...</option>
        {question.options.map((op) => (
          <option key={op}>{op}</option>
        ))}
      </select>
    );

  if (question.type === "radio")
    return (
      <div className="space-y-2">
        {question.options.map((op) => (
          <label key={op} className="flex gap-2">
            <input type="radio" checked={value === op} onChange={() => onChange(op)} />
            {op}
          </label>
        ))}
      </div>
    );

  if (question.type === "checkbox") {
    const arr = value || [];
    return (
      <div className="space-y-2">
        {question.options.map((op) => (
          <label key={op} className="flex gap-2">
            <input
              type="checkbox"
              checked={arr.includes(op)}
              onChange={() =>
                onChange(arr.includes(op) ? arr.filter((i) => i !== op) : [...arr, op])
              }
            />
            {op}
          </label>
        ))}
      </div>
    );
  }

  return null;
}
