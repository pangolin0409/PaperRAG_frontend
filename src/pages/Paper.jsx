import React, { useState, useEffect, useCallback } from "react";
import { uploadPapers, listPapers, deletePaper, getPaperDetails } from "../integrations/Core";

import PaperUpload from "../components/papers/PaperUpload";
import PaperList from "../components/papers/PaperList";
import PaperDetails from "../components/papers/PaperDetails";

export default function PapersPage() {
  const [papers, setPapers] = useState([]);
  const [selectedPaper, setSelectedPaper] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadPapers = useCallback(async () => {
    try {
      setIsLoading(true);
      const data = await listPapers();
      setPapers(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Failed to load papers:", err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPapers();
  }, [loadPapers]);

  const handleSelectPaper = async (paper) => {
    if (selectedPaper?.hash === paper.hash) {
      setSelectedPaper(null);
      return;
    }
    try {
      setIsDetailsLoading(true);
      const details = await getPaperDetails(paper.hash);
      setSelectedPaper(details);
      setError(null);
    } catch (err) {
      setError(err.message);
      console.error("Failed to load paper details:", err);
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleFileUpload = async (files) => {
    try {
      setIsLoading(true);
      await uploadPapers(files);
      setError(null);
      loadPapers(); // Refresh the list
    } catch (err) {
      setError(err.message);
      console.error("Failed to upload files:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeletePaper = async (paperHash) => {
    try {
      await deletePaper(paperHash);
      setError(null);
      loadPapers(); // Refresh the list
      if (selectedPaper?.hash === paperHash) {
        setSelectedPaper(null);
      }
    } catch (err) {
      setError(err.message);
      console.error("Failed to delete paper:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">論文管理</h1>
          <p className="text-slate-600 text-lg">上傳、整理和管理您的研究論文集</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="space-y-8">
              <PaperUpload 
                onFileUpload={handleFileUpload}
                isLoading={isLoading}
              />
              
              <PaperList
                papers={papers}
                selectedPaper={selectedPaper}
                onSelectPaper={handleSelectPaper} // Use the new handler
                onDeletePaper={handleDeletePaper}
                isLoading={isLoading}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <PaperDetails 
              paper={selectedPaper}
              isLoading={isDetailsLoading} // Pass loading state
              onUpdatePaper={loadPapers}
            />
          </div>
        </div>
      </div>
    </div>
  );
}