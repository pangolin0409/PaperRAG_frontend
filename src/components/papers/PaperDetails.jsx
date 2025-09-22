import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { FileText, Hash, User, ArchiveRestore, Calendar } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const DetailSkeleton = () => (
  <Card className="shadow-lg border-0 bg-white">
    <CardHeader>
      <Skeleton className="h-8 w-3/4" />
      <div className="flex gap-2 mt-3">
        <Skeleton className="h-6 w-20" />
      </div>
    </CardHeader>
    <CardContent className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <Skeleton className="h-5 w-5 rounded-full" />
          <div className="w-full space-y-2">
            <Skeleton className="h-4 w-1/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

export default function PaperDetails({ paper, isLoading }) {
  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800 border-green-200";
      case "processing": return "bg-blue-100 text-blue-800 border-blue-200";
      case "failed": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };
  const getStatusText = (status) => {
    switch (status) {
      case "completed": return "已完成";
      case "processing": return "處理中";
      case "failed": return "失敗";
      default: return "等待中";
    }
  };
  if (isLoading) {
    return <DetailSkeleton />;
  }

  if (!paper) {
    return (
      <Card className="shadow-lg border-0 bg-white">
        <CardContent className="p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
            <FileText className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-lg font-medium text-slate-600 mb-2">選擇一篇論文</h3>
          <p className="text-sm text-slate-500">點擊左側列表中的論文來查看詳細資訊</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="text-xl text-slate-800 line-clamp-3">
          {paper.filename || "No filename"}
        </CardTitle>
        {paper.status && 
            <div className="flex flex-wrap gap-2 mt-3">
              <Badge className={getStatusColor(paper.status || paper.ingestion_status)}>
                                      {getStatusText(paper.status || paper.ingestion_status)}
              </Badge>
            </div>
        }
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-slate-400" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700">論文標題</p>
              <p className="text-sm text-slate-600 break-words">{paper.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-slate-400" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700">發表年份</p>
              <p className="text-sm text-slate-600 truncate">{paper.year}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <User className="w-5 h-5 text-slate-400" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700">作者</p>
              <p className="text-sm text-slate-600 break-words">{paper.authors}</p>
            </div>
          </div>
          {paper.arxiv_id && (<div className="flex items-center gap-3">
            <ArchiveRestore className="w-5 h-5 text-slate-400" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700">ARXIV ID</p>
              <p className="text-sm text-slate-600 truncate font-mono">{paper.arxiv_id}</p>
            </div>
          </div>
          )}
          {paper.doi && (<div className="flex items-center gap-3">
            <ArchiveRestore className="w-5 h-5 text-slate-400" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700">DOI</p>
              <p className="text-sm text-slate-600 truncate font-mono">{paper.doi}</p>
            </div>
          </div>
          )}
          <div className="flex items-center gap-3">
            <Hash className="w-5 h-5 text-slate-400" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700">HASH</p>
              <p className="text-sm text-slate-600 break-all font-mono">{paper.hash}</p>
            </div>
          </div>
        </div>

        {paper.chunks && <>
            <Separator />
            <div className="space-y-2">
                <p className="text-sm font-medium text-slate-700">處理資訊</p>
                <p className="text-sm text-slate-600">分割成 {paper.chunks} 個 chunks</p>
            </div>
        </>}
      </CardContent>
    </Card>
  );
}