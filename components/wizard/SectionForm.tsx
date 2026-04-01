"use client";

import { useState } from "react";
import { Section } from "@/lib/sections";
import { SectionAnswers } from "@/lib/types";
import { Sparkles, ChevronRight, Info } from "lucide-react";

interface SectionFormProps {
  section: Section;
  initialAnswers?: SectionAnswers;
  onSubmit: (answers: SectionAnswers) => void;
  isGenerating: boolean;
}

const tagBg: Record<string, string> = {
  red: "bg-rose-500/10 text-rose-400 border-rose-500/30",
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  purple: "bg-violet-500/10 text-violet-400 border-violet-500/30",
};

export default function SectionForm({
  section,
  initialAnswers = {},
  onSubmit,
  isGenerating,
}: SectionFormProps) {
  const [answers, setAnswers] = useState<SectionAnswers>(initialAnswers);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: "" }));
  };

  const handleSubmit = () => {
    const newErrors: Record<string, string> = {};
    section.questions.forEach((q) => {
      if (!answers[q.id] || answers[q.id].trim() === "") {
        newErrors[q.id] = "이 항목을 입력해주세요";
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(answers);
  };

  const allFilled = section.questions.every(
    (q) => answers[q.id] && answers[q.id].trim()
  );

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-8 py-10">
        {/* Section header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">{section.icon}</span>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded border ${tagBg[section.tagColor]}`}
                >
                  {section.tag} — {
                    { P: "Problem", S: "Solution", M: "Market", T: "Team" }[
                      section.tag
                    ]
                  }
                </span>
              </div>
              <h2 className="text-2xl font-bold text-white">{section.title}</h2>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed ml-12">
            {section.description}
          </p>
        </div>

        {/* Tip box */}
        <div className="mb-8 flex gap-3 bg-amber-950/30 border border-amber-700/30 rounded-xl p-4">
          <Info size={16} className="text-amber-400 mt-0.5 shrink-0" />
          <p className="text-amber-200/70 text-xs leading-relaxed">
            <span className="font-semibold text-amber-300">작성 팁:</span> 구체적인 수치와 근거를 포함할수록 높은 평가를 받습니다.
            심사위원은 5~7분 안에 검토하므로 명확하고 간결하게 작성해주세요.
          </p>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {section.questions.map((question, idx) => (
            <div key={question.id}>
              <label className="block mb-2">
                <span className="text-gray-200 text-sm font-medium">
                  <span className="text-gray-600 mr-2">{idx + 1}.</span>
                  {question.label}
                </span>
                {question.hint && (
                  <span className="block text-xs text-blue-400/70 mt-0.5 ml-4">
                    💡 {question.hint}
                  </span>
                )}
              </label>

              {question.type === "textarea" ? (
                <textarea
                  value={answers[question.id] || ""}
                  onChange={(e) => handleChange(question.id, e.target.value)}
                  placeholder={question.placeholder}
                  rows={4}
                  className={`w-full bg-gray-900 border rounded-xl px-4 py-3 text-gray-200 text-sm
                    placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50
                    transition-all resize-none leading-relaxed
                    ${errors[question.id] ? "border-rose-500/50" : "border-gray-700 hover:border-gray-600"}`}
                />
              ) : (
                <input
                  type={question.type}
                  value={answers[question.id] || ""}
                  onChange={(e) => handleChange(question.id, e.target.value)}
                  placeholder={question.placeholder}
                  className={`w-full bg-gray-900 border rounded-xl px-4 py-3 text-gray-200 text-sm
                    placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50
                    transition-all
                    ${errors[question.id] ? "border-rose-500/50" : "border-gray-700 hover:border-gray-600"}`}
                />
              )}

              {errors[question.id] && (
                <p className="text-rose-400 text-xs mt-1.5 ml-1">
                  ⚠ {errors[question.id]}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Submit button */}
        <div className="mt-10">
          <button
            onClick={handleSubmit}
            disabled={isGenerating}
            className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-semibold
              text-sm transition-all duration-300
              ${
                isGenerating
                  ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                  : allFilled
                  ? "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-900/30 hover:shadow-blue-800/40 hover:-translate-y-0.5"
                  : "bg-gray-800 text-gray-400 hover:bg-gray-700 text-gray-300"
              }`}
          >
            {isGenerating ? (
              <>
                <div className="w-4 h-4 border-2 border-gray-500 border-t-gray-300 rounded-full animate-spin" />
                AI가 내용을 생성하고 있습니다...
              </>
            ) : (
              <>
                <Sparkles size={16} />
                AI로 사업계획서 내용 생성하기
                <ChevronRight size={16} />
              </>
            )}
          </button>

          {!allFilled && !isGenerating && (
            <p className="text-center text-gray-600 text-xs mt-3">
              모든 항목을 입력하면 AI 생성이 활성화됩니다
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
