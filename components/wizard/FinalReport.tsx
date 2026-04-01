"use client";

import { useState } from "react";
import { Download, Copy, Check, FileText, RefreshCw } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface FinalReportProps {
  reportContent: string;
  projectName: string;
  isGenerating: boolean;
  onGenerate: () => void;
  onRestart: () => void;
}

export default function FinalReport({
  reportContent,
  projectName,
  isGenerating,
  onGenerate,
  onRestart,
}: FinalReportProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(reportContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([reportContent], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${projectName || "사업계획서"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!reportContent && !isGenerating) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-6">🎉</div>
          <h2 className="text-2xl font-bold text-white mb-3">
            모든 섹션 작성 완료!
          </h2>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed">
            11개 섹션의 내용을 바탕으로 완성된 사업계획서를 생성합니다.
            디지플래닛 PSMT 구조에 맞게 통합됩니다.
          </p>
          <button
            onClick={onGenerate}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-emerald-600
              hover:from-blue-500 hover:to-emerald-500 rounded-2xl text-white font-bold text-base
              transition-all shadow-xl hover:-translate-y-1 mx-auto"
          >
            <FileText size={20} />
            최종 사업계획서 생성하기
          </button>
        </div>
      </div>
    );
  }

  if (isGenerating) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-gray-700 border-t-blue-500 rounded-full animate-spin mx-auto mb-6" />
          <h3 className="text-white font-bold text-lg mb-2">
            사업계획서를 통합하고 있습니다...
          </h3>
          <p className="text-gray-500 text-sm">
            11개 섹션을 하나의 완성된 문서로 정리 중입니다
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-3xl mx-auto px-8 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white">최종 사업계획서</h2>
            <p className="text-gray-500 text-xs mt-0.5">{projectName}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 bg-gray-800 hover:bg-gray-700 
                rounded-lg text-gray-300 text-sm transition-colors"
            >
              {copied ? (
                <><Check size={14} className="text-emerald-400" /> 복사됨</>
              ) : (
                <><Copy size={14} /> 복사</>
              )}
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 
                rounded-lg text-white text-sm font-medium transition-colors"
            >
              <Download size={14} /> 다운로드
            </button>
          </div>
        </div>

        {/* Report content */}
        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
          <div className="prose prose-invert max-w-none
            prose-headings:text-gray-100 prose-headings:font-bold
            prose-h1:text-xl prose-h1:border-b prose-h1:border-gray-700 prose-h1:pb-4
            prose-h2:text-base prose-h2:border-b prose-h2:border-gray-800 prose-h2:pb-2 prose-h2:mt-8
            prose-h3:text-sm prose-h3:text-gray-200
            prose-p:text-gray-300 prose-p:leading-relaxed
            prose-li:text-gray-300
            prose-strong:text-gray-100
            prose-table:text-sm
            prose-th:text-gray-200 prose-th:font-semibold prose-th:p-2 prose-th:bg-gray-800/50
            prose-td:text-gray-300 prose-td:p-2 prose-td:border-gray-700
            prose-hr:border-gray-800
          ">
            <ReactMarkdown>{reportContent}</ReactMarkdown>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={onRestart}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-800 hover:bg-gray-700 
              rounded-xl text-gray-400 hover:text-gray-200 text-sm transition-all"
          >
            <RefreshCw size={14} />
            새 사업계획서 작성하기
          </button>
        </div>
      </div>
    </div>
  );
}
