import React, { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Upload, FileText, FolderOpen, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function PaperUpload({ onFileUpload, isLoading }) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files).filter(
      file => file.type === "application/pdf"
    );
    
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files).filter(
      file => file.type === "application/pdf"
    );
    
    if (files.length > 0) {
      onFileUpload(files);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl text-slate-800">
          <Upload className="w-6 h-6 text-blue-500" />
          上傳論文
        </CardTitle>
      </CardHeader>
      <CardContent>
        {!isLoading ? (
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 cursor-pointer ${
              dragActive 
                ? "border-blue-400 bg-blue-50" 
                : "border-slate-200 hover:border-blue-300 hover:bg-blue-50/30"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf"
              onChange={handleFileInput}
              className="hidden"
            />
            
            <div className="text-center">
              <motion.div
                animate={dragActive ? { scale: 1.1 } : { scale: 1 }}
                className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center"
              >
                <FileText className="w-10 h-10 text-blue-600" />
              </motion.div>
              
              <h3 className="text-xl font-semibold text-slate-800 mb-2">
                拖曳 PDF 文件到此處
              </h3>
              <p className="text-slate-500 mb-6">
                或點擊下方按鈕選擇文件
              </p>
              
              <div className="flex gap-3 justify-center">
                <Button
                  onClick={handleBrowseClick}
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  選擇 PDF 文件
                </Button>
                
              </div>
              
              <p className="text-xs text-slate-400 mt-4">
                支援 PDF 格式，可同時上傳多個文件
              </p>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <Loader2 className="w-12 h-12 mx-auto mb-4 animate-spin text-blue-500" />
            <h3 className="text-lg font-medium text-slate-800 mb-2">正在處理文件</h3>
            <p className="text-slate-500 mb-4">正在上傳並解析您的論文內容...</p>
            <Progress value={65} className="w-64 mx-auto" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}