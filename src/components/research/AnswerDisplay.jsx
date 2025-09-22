import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Brain, Copy, BookmarkPlus } from "lucide-react";
import { Separator } from "@/components/ui/separator";

// 將答案文字切割成 React element，讓 citation 可點擊
const renderAnswerWithCitations = (text, onCitationClick) => {
  const parts = text.split(/(\[\d+\])/g);
  return parts.map((part, i) => {
    if (/\[\d+\]/.test(part)) {
      const number = part.replace(/\[|\]/g, "");
      return (
        <button
          key={i}
          onClick={() => onCitationClick(number)}
          className="mx-0.5 inline-flex items-center px-1.5 py-0.5 text-xs font-medium rounded bg-blue-100 text-blue-700 hover:bg-blue-200 transition"
        >
          [{number}]
        </button>
      );
    }
    return <span key={i}>{part}</span>;
  });
};

export default function AnswerDisplay({ answer, query, modelUsed, promptMode }) {
  const handleCopyAnswer = () => {
    navigator.clipboard.writeText(answer);
  };

  const handleCitationClick = (id) => {
    const el = document.getElementById(`retrieval-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const promptModeNames = {
    summary: "摘要模式",
    tech: "技術分析",
    citation: "引用強化",
    custom: "自定義模式",
  };

  return (
    <div className="space-y-4">
      {/* Title */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200"></div>
        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          LLM 回答
        </h3>
        <div className="h-px flex-1 bg-slate-200"></div>
      </div>

      {/* Answer Card */}
      <div className="bg-gradient-to-br from-blue-50/50 to-indigo-50/50 p-6 rounded-xl border border-blue-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-md">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <h4 className="font-semibold text-slate-800">AI 分析與回答</h4>

            {/* Metadata */}
            <div className="flex gap-2 ml-2">
              <Badge variant="outline" className="text-xs">
                {modelUsed}
              </Badge>
              <Badge
                variant="outline"
                className="text-xs bg-purple-50 text-purple-700"
              >
                {promptModeNames[promptMode]}
              </Badge>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyAnswer}
              className="text-slate-500 hover:text-slate-800"
            >
              <Copy className="w-4 h-4 mr-1" />
              複製
            </Button>
          </div>
        </div>

        {/* Answer Content */}
        <div className="prose prose-slate max-w-none">
          <div className="text-slate-700 leading-relaxed">
            {renderAnswerWithCitations(answer, handleCitationClick)}
          </div>
        </div>

        <Separator className="my-4 bg-blue-100" />
        <p className="text-xs text-slate-500">
          Query: <span className="italic">{query}</span>
        </p>
      </div>
    </div>
  );
}
