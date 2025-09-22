import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Loader2, BookOpen } from "lucide-react";
import RetrievalResults from "./RetrievalResults";
import AnswerDisplay from "./AnswerDisplay";

export default function QAPanel({ onSearch, isSearching, searchResults, initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() && !isSearching) {
      onSearch(query.trim());
    }
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl text-slate-800">
          <BookOpen className="w-6 h-6 text-indigo-500" />
          文獻問答
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="請輸入您的研究問題..."
              className="pr-28 h-14 text-lg rounded-xl border-slate-200 focus:border-blue-500 focus:ring-blue-500"
              disabled={isSearching}
            />
            <Button
              type="submit"
              size="lg"
              disabled={!query.trim() || isSearching}
              className="absolute right-2 top-2 h-10 px-6 bg-blue-600 hover:bg-blue-700 rounded-lg text-white"
            >
              {isSearching ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Search className="w-5 h-5 mr-2" />
                  搜尋
                </>
              )}
            </Button>
          </div>
        </form>

        {isSearching && !searchResults && (
            <div className="text-center py-12">
                <Loader2 className="w-8 h-8 mx-auto animate-spin text-blue-500"/>
                <p className="mt-4 text-slate-500">正在檢索與生成回答...</p>
            </div>
        )}

        {searchResults && (
          <div className="space-y-8">
            <AnswerDisplay 
              answer={searchResults.answer}
              query={searchResults.query}
              modelUsed={searchResults.model_used}
              promptMode={searchResults.prompt_mode}
            />
            <RetrievalResults results={searchResults.sources} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}