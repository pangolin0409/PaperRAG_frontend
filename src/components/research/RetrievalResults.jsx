import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, ExternalLink, Calendar, Hash, ChevronDown, ChevronUp } from "lucide-react";
import { motion } from "framer-motion";

export default function RetrievalResults({ results }) {
  const [open, setOpen] = useState(false);

  if (!results || results.length === 0) {
    return null;
  }

  return (
    <div className="space-y-4">
      {/* header with toggle */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          檢索結果
        </h3>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setOpen(!open)}
          className="text-slate-600"
        >
          {open ? (
            <>
              <ChevronUp className="w-4 h-4 mr-1" /> 收起
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 mr-1" /> 展開
            </>
          )}
        </Button>
      </div>

      {/* collapsible area */}
      {open && (
        <div className="space-y-3">
          {results.map((result, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:bg-blue-50/30 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-blue-100 text-blue-800 text-xs">
                      [{index + 1}]
                    </Badge>
                    <h4 className="font-semibold text-slate-800 line-clamp-1">
                      {result.paper_title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    {result.paper_year && (
                      <div className="flex items-center gap-1 text-sm text-slate-500">
                        <Calendar className="w-3 h-3" />
                        {result.paper_year}
                      </div>
                    )}
                    <div className="flex items-center gap-1 text-sm text-slate-500">
                      <Hash className="w-3 h-3" />
                      頁面 {result.page_start}～{result.page_end}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      相關度 {Math.round(result.score)}%
                    </Badge>
                  </div>

                  <p className="text-slate-600 leading-relaxed text-sm mb-3">
                    {result.chunk_text}
                  </p>

                  {result.paper_doi && (
                    <Button variant="outline" size="sm" className="h-8 text-xs">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      查看原文
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
