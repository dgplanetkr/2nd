"use client";

import { SECTIONS, SECTION_TAGS } from "@/lib/sections";
import { SectionResult } from "@/lib/types";
import { CheckCircle, Circle, Lock } from "lucide-react";

interface SidebarProps {
  currentIndex: number;
  completedSections: Partial<Record<string, SectionResult>>;
  onSectionClick: (index: number) => void;
}

const tagColors: Record<string, string> = {
  red: "bg-rose-500",
  blue: "bg-blue-500",
  green: "bg-emerald-500",
  purple: "bg-violet-500",
};

const tagBorders: Record<string, string> = {
  red: "border-rose-500/30",
  blue: "border-blue-500/30",
  green: "border-emerald-500/30",
  purple: "border-violet-500/30",
};

export default function Sidebar({
  currentIndex,
  completedSections,
  onSectionClick,
}: SidebarProps) {
  const completedCount = Object.keys(completedSections).length;
  const progress = Math.round((completedCount / SECTIONS.length) * 100);

  return (
    <aside className="w-72 bg-gray-950 border-r border-gray-800 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">📄</span>
          <h1 className="text-white font-bold text-lg tracking-tight">
            BizPlan Wizard
          </h1>
        </div>
        <p className="text-gray-500 text-xs">디지플래닛 방식 사업계획서</p>

        {/* Progress bar */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-400 text-xs">전체 진행률</span>
            <span className="text-white text-xs font-bold">{progress}%</span>
          </div>
          <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-gray-600 text-xs mt-1.5">
            {completedCount}/{SECTIONS.length} 섹션 완료
          </p>
        </div>
      </div>

      {/* PSMT Legend */}
      <div className="px-6 py-3 border-b border-gray-800 flex gap-2 flex-wrap">
        {Object.entries(SECTION_TAGS).map(([tag, info]) => (
          <span
            key={tag}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs border ${tagBorders[info.color]}`}
          >
            <span
              className={`w-4 h-4 ${tagColors[info.color]} rounded text-white text-[10px] flex items-center justify-center font-bold`}
            >
              {tag}
            </span>
            <span className="text-gray-400">{info.desc}</span>
          </span>
        ))}
      </div>

      {/* Section list */}
      <div className="flex-1 overflow-y-auto py-2">
        {SECTIONS.map((section, index) => {
          const isCompleted = !!completedSections[section.key];
          const isCurrent = index === currentIndex;
          const isAccessible = index <= completedCount || isCompleted;

          return (
            <button
              key={section.key}
              onClick={() => isAccessible && onSectionClick(index)}
              disabled={!isAccessible}
              className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-all group
                ${isCurrent ? "bg-gray-800/80 border-r-2 border-blue-500" : ""}
                ${isCompleted && !isCurrent ? "hover:bg-gray-900/50" : ""}
                ${!isAccessible ? "opacity-40 cursor-not-allowed" : "cursor-pointer"}
              `}
            >
              {/* Icon */}
              <div className="mt-0.5 shrink-0">
                {isCompleted ? (
                  <CheckCircle size={16} className="text-emerald-400" />
                ) : isCurrent ? (
                  <Circle size={16} className="text-blue-400 fill-blue-400/20" />
                ) : (
                  <Lock size={14} className="text-gray-600 mt-0.5" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${tagColors[section.tagColor]} text-white`}
                  >
                    {section.tag}
                  </span>
                  <span
                    className={`text-xs font-medium truncate ${
                      isCurrent
                        ? "text-white"
                        : isCompleted
                        ? "text-gray-300"
                        : "text-gray-500"
                    }`}
                  >
                    {section.title}
                  </span>
                </div>
                <p className="text-[11px] text-gray-600 truncate">
                  {section.icon} {section.description.slice(0, 28)}...
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom CTA */}
      {completedCount === SECTIONS.length && (
        <div className="p-4 border-t border-gray-800">
          <div className="bg-gradient-to-r from-emerald-900/50 to-blue-900/50 border border-emerald-700/30 rounded-lg p-3 text-center">
            <p className="text-emerald-400 text-xs font-bold">
              🎉 모든 섹션 완료!
            </p>
            <p className="text-gray-400 text-xs mt-0.5">
              사업계획서를 생성하세요
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
