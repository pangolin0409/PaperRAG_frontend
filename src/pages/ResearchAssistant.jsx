import React, { useState, useEffect, useCallback } from "react";
import { search, listModels, listPrompts, getDatabaseStats } from "../integrations/Core";

import { useResearchAssistant } from "../context/ResearchAssistantContext";

import QAPanel from "../components/research/QAPanel";
import ModelSelector from "../components/research/ModelSelector";
import PromptModeSelector from "../components/research/PromptModeSelector";
import DatabaseStatus from "../components/research/DatabaseStatus";

export default function ResearchAssistantPage() {
  const {
    searchResults, setSearchResults,
    isSearching, setIsSearching,
    error, setError,
    query, setQuery // Assuming you want to preserve the query text as well
  } = useResearchAssistant();

  const [prompts, setPrompts] = useState([]);
  const [dbStatus, setDbStatus] = useState(null);
  
  // Model-related state lifted up
  const [provider, setProvider] = useState("Local");
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState(null);
  const [isLoadingModels, setIsLoadingModels] = useState(false);
  const [modelError, setModelError] = useState(null);
  const [hasApiKey, setHasApiKey] = useState(false);

  const [promptMode, setPromptMode] = useState("summary");
  const [customPrompt, setCustomPrompt] = useState("");
  // The following states are now managed by context
  // const [searchResults, setSearchResults] = useState(null);
  // const [isSearching, setIsSearching] = useState(false);
  // const [error, setError] = useState(null);

  const fetchModels = useCallback(async (currentProvider, key) => {
    setIsLoadingModels(true);
    setModelError(null);
    setModels([]);
    try {
      const fetchedModels = await listModels(currentProvider, key);
      setModels(fetchedModels || []);
      // Automatically select the first model if none is selected
      if (fetchedModels && fetchedModels.length > 0) {
        setSelectedModel(fetchedModels[0].id);
      }
    } catch (err) {
      setModelError(err.message);
    } finally {
      setIsLoadingModels(false);
    }
  }, []);

  const checkAndFetchModels = useCallback(async (prov) => {
    if (prov === "Local") {
      setHasApiKey(true);
      fetchModels("Local", null);
    } else {
      const key = localStorage.getItem(`${prov.toLowerCase()}_api_key`);
      if (key) {
        setHasApiKey(true);
        fetchModels(prov, key);
      } else {
        setHasApiKey(false);
        setModels([]);
        setSelectedModel(null);
      }
    }
  }, [fetchModels]);

  useEffect(() => {
    // Initial data load for prompts and db status
    const loadBaseData = async () => {
      try {
        const [promptsData, statsData] = await Promise.all([
          listPrompts(),
          getDatabaseStats(),
        ]);
        setPrompts(promptsData);
        setDbStatus(statsData);
      } catch (err) {
        setError(err.message);
        // Also set a default/error state for dbStatus if it fails
        setDbStatus({ error: "Failed to load status" });
      }
    };
    loadBaseData();
  }, []); // Runs once on mount

  useEffect(() => {
    checkAndFetchModels(provider);
  }, [provider, checkAndFetchModels]); // Runs whenever provider changes

  const handleProviderChange = (newProvider) => {
    setProvider(newProvider);
    // The useEffect above will handle the model fetching
  };

  const handleApiKeySaved = () => {
    // Re-check for the key and fetch models after it's saved
    checkAndFetchModels(provider);
  };

  const handleSearch = async (searchQuery) => {
    setQuery(searchQuery); // Save query to context
    if (!searchQuery.trim() || !selectedModel) {
        setError("Please select a model before searching.");
        return;
    }

    setIsSearching(true);
    setSearchResults(null);
    setError(null);

    const isCloudModel = provider !== 'Local';
    let payload = {
      query: searchQuery,
      k: 5,
      mode: promptMode,
      custom_prompt: promptMode === 'custom' ? customPrompt : ''
    };

    if (isCloudModel) {
      const apiKey = localStorage.getItem(`${provider.toLowerCase()}_api_key`);
      if (!apiKey) {
        alert(`API Key for ${provider} not found. Please add it in the Model Selector.`);
        setIsSearching(false);
        return;
      }
      payload = { ...payload, model: selectedModel, provider: provider, api_key: apiKey };
    } else {
      payload = { ...payload, model: selectedModel, provider: provider, api_key: null };
    }

    try {
      const results = await search(payload);
      setSearchResults(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSearching(false);
    }
  };

  const handleModelsReload = () => {
    checkAndFetchModels(provider);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-800 mb-3">AI 研究論文助理</h1>
          <p className="text-slate-600 text-lg">智能檢索與問答系統，幫助您快速理解研究內容</p>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="space-y-6">
              <DatabaseStatus status={dbStatus} onRebuild={handleModelsReload} />
              <ModelSelector 
                provider={provider}
                selectedModel={selectedModel}
                models={models}
                isLoading={isLoadingModels}
                error={modelError}
                hasApiKey={hasApiKey}
                onProviderChange={handleProviderChange}
                onModelChange={setSelectedModel}
                onApiKeySaved={handleApiKeySaved}
                onModelsReload={handleModelsReload}
              />
              <PromptModeSelector
                prompts={prompts}
                promptMode={promptMode}
                onPromptModeChange={setPromptMode}
                customPrompt={customPrompt}
                onCustomPromptChange={setCustomPrompt}
              />
            </div>
          </div>

          <div className="lg:col-span-3">
            <QAPanel
              onSearch={handleSearch}
              isSearching={isSearching}
              searchResults={searchResults}
              initialQuery={query}
            />
          </div>
        </div>
      </div>
    </div>
  );
}