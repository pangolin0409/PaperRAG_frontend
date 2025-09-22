import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Cpu, Download, RefreshCw, Check, AlertTriangle, Save, KeyRound, Loader2 } from "lucide-react";
import { downloadModel } from "../../integrations/Core";

// const PROVIDERS = ["Local", "OpenAI", "Google", "Anthropic"];
const PROVIDERS = ["Local", "Google"];

export default function ModelSelector({
  provider,
  selectedModel,
  models,
  isLoading,
  error,
  hasApiKey,
  onProviderChange,
  onModelChange,
  onApiKeySaved,
  onModelsReload
}) {
  const [apiKeyInput, setApiKeyInput] = useState("");
  
  // Local-only state
  const [modelToDownload, setModelToDownload] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadMessage, setDownloadMessage] = useState("");

  const handleSaveKey = () => {
    if (!apiKeyInput.trim()) return;
    localStorage.setItem(`${provider.toLowerCase()}_api_key`, apiKeyInput);
    setApiKeyInput("");
    if(onApiKeySaved) onApiKeySaved();
  };

  const handleDownload = async () => {
    if (!modelToDownload.trim()) {
      setDownloadMessage("Please enter a model name.");
      return;
    }
    setIsDownloading(true);
    setDownloadMessage(`Downloading ${modelToDownload}...`);
    try {
      await downloadModel(modelToDownload);
      setDownloadMessage(`Successfully downloaded ${modelToDownload}!`);
      setModelToDownload("");
      if (onModelsReload) onModelsReload();
    } catch (err) {
      setDownloadMessage(`Download failed: ${err.message}`);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg text-slate-800">
          <Cpu className="w-5 h-5 text-green-500" />
          AI 模型選擇
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select value={provider} onValueChange={onProviderChange}>
          <SelectTrigger>
            <SelectValue placeholder="選擇 Provider" />
          </SelectTrigger>
          <SelectContent className="bg-white border border-slate-200 shadow-md rounded-md">
            {PROVIDERS.map(p => <SelectItem key={p} value={p}>{p}</SelectItem>)}
          </SelectContent>
        </Select>

          

        {isLoading && (
          <div className="flex justify-center items-center p-4">
            <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
          </div>
        )}

        {error && (
          <div className="text-sm text-red-500 p-2 bg-red-50 rounded-md flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Error: {error}</span>
          </div>
        )}

        {!isLoading && !error && models.length > 0 && (
          <Select value={selectedModel || ''} onValueChange={onModelChange}>
            <SelectTrigger>
              <SelectValue placeholder={`選擇 ${provider} 模型`} />
            </SelectTrigger>
            <SelectContent className="bg-white border border-slate-200 shadow-md rounded-md">
              {models.map((model) => (
                <SelectItem key={model.model} value={model.model}>
                  {model.model}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
        {provider !== 'Local' && (
        <div className="space-y-2 pt-4 border-t">
            <label className="text-sm font-medium text-slate-600 flex items-center gap-2"><KeyRound className="w-4 h-4"/>請輸入 API Key {provider}</label>
            <div className="flex gap-2">
              <Input 
                type="password"
                placeholder={`Enter your ${provider} API Key`}
                value={apiKeyInput}
                onChange={(e) => setApiKeyInput(e.target.value)}
              />
              <Button onClick={handleSaveKey}><Save className="w-4 h-4" /></Button>
            </div>
          </div>
        )}
        {provider === 'Local' && (
           <div className="space-y-2 pt-4 border-t">
              <p className="text-sm font-medium text-slate-600">下載新模型</p>
              <div className="flex gap-2">
                  <Input 
                      placeholder="e.g., mistral:7b"
                      value={modelToDownload}
                      onChange={(e) => setModelToDownload(e.target.value)}
                      disabled={isDownloading}
                  />
                  <Button onClick={handleDownload} disabled={isDownloading}>
                      {isDownloading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                  </Button>
              </div>
              {downloadMessage && (
                  <div className="text-sm text-center flex items-center justify-center gap-2 p-2 rounded-md bg-slate-50">
                      {downloadMessage.includes('failed') ? <AlertTriangle className="w-4 h-4 text-red-500" /> : <Check className="w-4 h-4 text-green-500" />}
                      <span>{downloadMessage}</span>
                  </div>
              )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
