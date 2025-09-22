const API_BASE_URL = 'http://localhost:8000';

const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred' }));
    throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// 1. Paper Management
export const uploadPapers = async (files) => {
  const formData = new FormData();
  files.forEach(file => {
    formData.append('files', file); // key = "files"
  });
  
  const response = await fetch(`${API_BASE_URL}/papers/upload`, {
      method: 'POST',
      body: formData,
  });
  return handleResponse(response);
};

export const listPapers = async () => {
  const response = await fetch(`${API_BASE_URL}/papers/list_papers`);
  const data = await handleResponse(response);
  return data.papers;
};

export const getPaperDetails = async (hash) => {
  // This endpoint is not in the spec, assuming a future implementation
  // For now, it might just return the basic info from the list
  const papers = await listPapers();
  const paper = papers.find(p => p.hash === hash);
  if (!paper) throw new Error('Paper not found');
  // Simulate a more detailed response if needed, for now, return as is
  return paper; 
};

export const deletePaper = async (hash) => {
  const response = await fetch(`${API_BASE_URL}/papers/${hash}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};

// 2. Database Management
export const getDatabaseStats = async () => {
  const response = await fetch(`${API_BASE_URL}/database/stats`);
  return handleResponse(response);
};

export const rebuildDatabase = async () => {
  const response = await fetch(`${API_BASE_URL}/database/rebuild`, {
    method: 'POST',
  });
  return handleResponse(response);
};


// 3. Model Management
export const listModels = async (provider, apiKey = null) => {
  const headers = {
    'Content-Type': 'application/json',
  };

  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  const response = await fetch(`${API_BASE_URL}/models/list_models?provider=${provider}`, {
    method: 'GET',
    headers,
  });
  const data = await handleResponse(response);
  return data.models;
};

export const downloadModel = async (modelName) => {
  const response = await fetch(`${API_BASE_URL}/models/download`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ model_name: modelName }),
  });
  return handleResponse(response);
};

// 4. Search and QA
export const search = async (payload) => {
  const response = await fetch(`${API_BASE_URL}/search/search`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(response);
};

// 5. Prompt Template Management
export const listPrompts = async () => {
  const response = await fetch(`${API_BASE_URL}/prompts/prompts`);
  const data = await handleResponse(response);
  return data.modes; // Destructure the 'modes' array
};

export const setPrompt = async (mode, custom_prompt = '') => {
  const response = await fetch(`${API_BASE_URL}/prompts/set`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ mode, custom_prompt }),
  });
  return handleResponse(response);
};