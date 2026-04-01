"use client";

import { useState } from "react";
import { CheckCircle, Edit3, ChevronRight, Copy, Check } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ResultPreviewProps {
  sectionTitle: string;
  generatedContent: string;
  onEdit: () => void;
  onNext: () => void;
  isLastSection: boolean;
}

export default function ResultPreview({
  sectionTitle,
  generatedContent,
  onEdit,
  onNext,
  isLastSection,
}: ResultPreviewProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-2xl mx-auto px-8 py-10">
        {/* Success header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center">
            <CheckCircle size={20} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">{sectionTitle}</h3>
            <p className="text-emerald-400 text-xs">AI 생성 완료 ✓</p>
          </div>
          <button
            onClick={handleCopy}
            className="ml-auto flex items-center gap-1.5 px-3 py-1.5 bg-gray-800 hover:bg-gray-700 
              rounded-lg text-gray-300 text-xs transition-colors"
          >
            {copied ? (
              <>
                <Check size={12} className="text-emerald-400" />
                복사됨
              </>
            ) : (
              <>
                <Copy size={12} />
                복사
              </>
            )}
          </button>
        </div>

        {/* Generated content */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 mb-6">
          <div className="prose prose-invert prose-sm max-w-none
            prose-headings:text-gray-100 prose-headings:font-bold
            prose-h2:text-base prose-h2:border-b prose-h2:border-gray-700 prose-h2:pb-2 prose-h2:mt-6
            prose-h3:text-sm prose-h3:text-gray-200
            prose-p:text-gray-300 prose-p:leading-relaxed prose-p:text-sm
            prose-li:text-gray-300 prose-li:text-sm
            prose-strong:text-gray-100
            prose-table:text-sm prose-thead:bg-gray-800/50
            prose-th:text-gray-200 prose-th:font-semibold prose-th:p-2
            prose-td:text-gray-300 prose-td:p-2 prose-td:border-gray-700
            prose-code:text-blue-300 prose-code:bg-gray-800 prose-code:px-1 prose-code:rounded
          ">
            <ReactMarkdown>{generatedContent}</ReactMarkdown>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            onClick={onEdit}
            className="flex items-center gap-2 px-5 py-3 bg-gray-800 hover:bg-gray-700 
              rounded-xl text-gray-300 text-sm font-medium transition-all"
          >
            <Edit3 size={15} />
            다시 작성
          </button>

          <button
            onClick={onNext}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 
              bg-blue-600 hover:bg-blue-500 rounded-xl text-white text-sm font-semibold
              transition-all shadow-lg shadow-blue-900/30 hover:-translate-y-0.5"
          >
            {isLastSection ? (
              <>
                🎉 전체 사업계획서 생성하기
              </>
            ) : (
              <>
                다음 섹션으로
                <ChevronRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
