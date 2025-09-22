
import React, { useState, useEffect, useCallback } from "react";
import { listPapers, deletePaper, getDatabaseStats, rebuildDatabase } from "@/integrations/Core";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Database, RefreshCw, FileText, Layers, Cpu, CheckCircle, AlertCircle, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function DatabasePage() {
  const [papers, setPapers] = useState([]);
  const [dbStats, setDbStats] = useState({
    total_papers: 0,
    total_chunks: 0,
    embedding_model: "N/A",
    index_status: "loading"
  });
  const [isRebuilding, setIsRebuilding] = useState(false);
  const [rebuildProgress, setRebuildProgress] = useState(0);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      setError(null);
      const [stats, paperData] = await Promise.all([
        getDatabaseStats(),
        listPapers()
      ]);
      setDbStats(stats);
      setPapers(paperData);

      // If the backend is already indexing, reflect that in the UI
      if (stats.index_status === "indexing") {
        setIsRebuilding(true);
      }

    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Polling effect for rebuild status
  useEffect(() => {
    if (!isRebuilding) return;

    const intervalId = setInterval(async () => {
      try {
        const stats = await getDatabaseStats();
        setDbStats(stats);
        if (stats.index_status !== "indexing") {
          setIsRebuilding(false);
          clearInterval(intervalId);
          await loadData(); // Refresh all data once done
        } else {
            // You might want to calculate a more meaningful progress
            // For now, we'll just show an indeterminate progress
            setRebuildProgress(prev => (prev + 10) % 100);
        }
      } catch (err) {
        setError("無法獲取重建狀態: " + err.message);
        setIsRebuilding(false); // Stop polling on error
        clearInterval(intervalId);
      }
    }, 2000); // Poll every 2 seconds

    return () => clearInterval(intervalId);
  }, [isRebuilding, loadData]);

  const handleRebuildDatabase = async () => {
    try {
      setError(null);
      await rebuildDatabase();
      setIsRebuilding(true);
      setRebuildProgress(0);
    } catch (err) {
      setError("啟動重建失敗: " + err.message);
    }
  };

  const handleDeletePaper = async (hash) => {
    try {
      setError(null);
      await deletePaper(hash);
      // Refresh data after deletion
      await loadData();
    } catch (err) {
      setError("刪除論文失敗: " + err.message);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "indexing": return "bg-blue-100 text-blue-800";
      case "ready": return "bg-green-100 text-green-800";
      case "failed": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
        'ready': '就緒',
        'indexing': '索引中',
        'empty': '空白',
        'loading': '讀取中'
    };
    return statusMap[status] || status;
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">向量資料庫狀態</h1>
          <p className="text-slate-600 text-lg">監控與管理論文向量化處理狀態</p>
        </div>

        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
            <p className="font-bold">錯誤</p>
            <p>{error}</p>
          </div>
        )}

        {/* Database Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="shadow-lg border-0 bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-600 text-sm font-medium">總論文數</CardTitle>
                <FileText className="w-5 h-5 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-800">{dbStats.total_papers}</div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-600 text-sm font-medium">總文本塊數</CardTitle>
                <Layers className="w-5 h-5 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-800">{dbStats.total_chunks}</div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-600 text-sm font-medium">嵌入模型</CardTitle>
                <Cpu className="w-5 h-5 text-purple-500" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-sm font-medium text-slate-800 truncate" title={dbStats.embedding_model}>
                {dbStats.embedding_model}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-0 bg-white">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-slate-600 text-sm font-medium">索引狀態</CardTitle>
                <Database className="w-5 h-5 text-amber-500" />
              </div>
            </CardHeader>
            <CardContent>
              <Badge className={getStatusColor(dbStats.index_status)}>
                {getStatusText(dbStats.index_status)}
              </Badge>
            </CardContent>
          </Card>
        </div>

        {/* Rebuild Database Section */}
        <Card className="shadow-lg border-0 bg-white mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl text-slate-800">
              <RefreshCw className="w-6 h-6" />
              重建向量資料庫
            </CardTitle>
          </CardHeader>
          <CardContent>
            {!isRebuilding ? (
              <div className="space-y-4">
                <p className="text-slate-600">
                  重新處理所有論文，更新向量嵌入和索引結構。這個操作會需要一些時間。
                </p>
                <Button
                  onClick={handleRebuildDatabase}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  disabled={isRebuilding || papers.length === 0}
                >
                  <RefreshCw className="w-4 h-4 mr-2 " />
                  開始重建資料庫
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-slate-700 font-medium">重建中... ({getStatusText(dbStats.index_status)})</span>
                  <span className="text-slate-500 text-sm">{rebuildProgress > 0 ? `${Math.round(rebuildProgress)}%` : ""}</span>
                </div>
                <Progress value={rebuildProgress} className="h-2" />
                <p className="text-sm text-slate-500">請稍候，正在處理您的論文...</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Paper Status List */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader>
            <CardTitle className="text-xl text-slate-800">論文列表</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {papers.map((paper) => (
                <div key={paper.hash} className="flex items-center justify-between p-4 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                     <FileText className="w-4 h-4 text-slate-500 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-slate-800 truncate" title={paper.title}>{paper.title || "標題讀取中..."}</p>
                      <p className="text-sm text-slate-500">{paper.filename}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="text-slate-500 hover:text-red-500">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>確定要刪除論文嗎？</AlertDialogTitle>
                          <AlertDialogDescription>
                            這個操作無法復原。這將會從資料庫中永久刪除論文及其相關的向量資料。
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>取消</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeletePaper(paper.hash)} className="bg-red-600 hover:bg-red-700">
                            確定刪除
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              ))}
              {papers.length === 0 && !error && (
                <div className="text-center py-8 text-slate-500">
                  資料庫中沒有論文。請至「論文管理」頁面上傳。
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
