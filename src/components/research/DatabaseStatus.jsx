import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function DatabaseStatus({ status }) {

  if (!status) {
    return (
      <Card className="shadow-lg border-0 bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg text-slate-800">
            <Database className="w-5 h-5 text-indigo-500" />
            資料庫狀態
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-lg text-slate-800">
            <div className="flex items-center gap-2">
                <Database className="w-5 h-5 text-indigo-500" />
                資料庫狀態
            </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-slate-500" />
            <span className="text-sm text-slate-600">總論文數</span>
          </div>
          <Badge variant="outline" className="font-medium">
            {status.total_papers ?? 'N/A'}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}