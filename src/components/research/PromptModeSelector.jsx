import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { MessageSquare, ChevronDown, Settings } from "lucide-react";

export default function PromptModeSelector({
  prompts,
  promptMode,
  onPromptModeChange,
  customPrompt,
  onCustomPromptChange
}) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const promptModeNames = {
    summary: "摘要模式",
    tech: "技術分析",
    citation: "引用強化",
    custom: "自定義模式",
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-slate-800">
          <MessageSquare className="w-5 h-5 text-purple-500" />
          回答模式
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Select value={promptMode} onValueChange={onPromptModeChange}>
            <SelectTrigger>
              <SelectValue placeholder="選擇回答模式" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 shadow-md rounded-md">
              {prompts.map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {promptModeNames[mode]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {promptMode === 'custom' && (
            <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen} className="pt-4 border-t">
              <CollapsibleTrigger asChild>
                <Button variant="outline" className="w-full justify-between">
                  <span className="flex items-center gap-2">
                    <Settings className="w-4 h-4" />
                    進階設定 (自定義提示)
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`} />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-4 pt-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 mb-2 block">
                    自定義提示模板
                  </label>
                  <Textarea
                    value={customPrompt}
                    onChange={(e) => onCustomPromptChange(e.target.value)}
                    placeholder="輸入您的自定義提示模板...\n使用 {query} 表示使用者問題，\n使用 {results} 表示檢索結果。"
                    className="h-32 resize-none"
                  />
                </div>
              </CollapsibleContent>
            </Collapsible>
          )}
        </div>
      </CardContent>
    </Card>
  );
}