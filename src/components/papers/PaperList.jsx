import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { FileText, Trash2, ExternalLink, Search, Calendar, User, PencilIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Skeleton } from "@/components/ui/skeleton";

export default function PaperList({ papers, selectedPaper, onSelectPaper, onDeletePaper, isLoading }) {
  const [searchTerm, setSearchTerm] = React.useState("");
  
  const filteredPapers = papers.filter(paper =>
    (paper.title?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    paper.authors?.some(author => 
      author.toLowerCase().includes(searchTerm.toLowerCase())
    ) ||
    paper.filename.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

  if (isLoading && papers.length === 0) {
    return (
        <Card className="shadow-lg border-0 bg-white">
            <CardHeader>
                <CardTitle className="flex items-center justify-between text-xl text-slate-800">
                    <div className="flex items-center gap-2">
                        <FileText className="w-6 h-6 text-blue-500" />
                        論文庫
                    </div>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <Skeleton key={i} className="h-20 w-full rounded-lg" />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center justify-between text-xl text-slate-800">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-blue-500" />
            論文庫
            <Badge variant="outline" className="ml-2">
              {papers.length} 篇論文
            </Badge>
          </div>
        </CardTitle>
        
        <div className="relative mt-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="搜尋論文標題、作者或檔名..."
            className="pl-10 border-slate-200"
          />
        </div>
      </CardHeader>
      
      <CardContent className="max-h-96 overflow-y-auto">
        {filteredPapers.length > 0 ? (
          <div className="space-y-3">
            {filteredPapers.map((paper, index) => (
              <motion.div
                key={paper.hash} // Use hash as key
                
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                
                className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer hover:shadow-md ${
                  selectedPaper?.hash === paper.hash // Use hash for selection
                    ? "border-blue-300 bg-blue-50 shadow-md"
                    : "border-slate-200 hover:border-blue-200 hover:bg-blue-50/30"
                }`}
                onClick={() => onSelectPaper(paper)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-slate-800 line-clamp-2 mb-2">
                      {paper.title || paper.filename}
                    </h4>
                    
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      {paper.authors && paper.authors.length > 0 && (
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <User className="w-3 h-3" />
                          <span>{paper.authors}</span>
                          {paper.authors.length > 2 && <span> +{paper.authors.length - 2}</span>}
                        </div>
                      )}
                      
                      {paper.year && (
                        <div className="flex items-center gap-1 text-xs text-slate-500">
                          <Calendar className="w-3 h-3" />
                          <span>{paper.year}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Badge className={getStatusColor(paper.status || paper.ingestion_status)}>
                        {getStatusText(paper.status || paper.ingestion_status)}
                      </Badge>
                      
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    {paper.file_url && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-slate-400 hover:text-blue-600"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(paper.file_url, "_blank");
                        }}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                    
                    <Button
                      variant="ghost"
                      size="icon" 
                      className="h-8 w-8 text-slate-400 hover:text-red-600"
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeletePaper(paper.hash); // Use hash for delete
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            {searchTerm ? "沒有找到符合條件的論文" : "尚未上傳任何論文"}
          </div>
        )}
      </CardContent>
    </Card>
  );
}