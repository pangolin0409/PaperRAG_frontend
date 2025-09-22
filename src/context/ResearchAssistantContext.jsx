import React, { createContext, useContext, useState } from 'react';

const ResearchAssistantContext = createContext();

export const useResearchAssistant = () => useContext(ResearchAssistantContext);

export const ResearchAssistantProvider = ({ children }) => {
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState(null);
  const [query, setQuery] = useState("");

  const value = {
    searchResults, setSearchResults,
    isSearching, setIsSearching,
    error, setError,
    query, setQuery
  };

  return (
    <ResearchAssistantContext.Provider value={value}>
      {children}
    </ResearchAssistantContext.Provider>
  );
};
