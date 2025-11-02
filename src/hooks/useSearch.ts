import { useState } from 'react';
import type { SearchResult } from '../types';

export const useSearch = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResults, setSearchResults] = useState<SearchResult | null>(null);
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string>("");

  const handleSubmit = async () => {
    if (!searchQuery.trim()) {
      setSearchError("Please enter a search query.");
      return;
    }

    setSearchLoading(true);
    setSearchResults(null);
    setSearchError("");

    try {
      const response = await fetch('http://localhost:3001/api/eye/search', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: searchQuery }),
      });

      if (!response.ok) {
        throw new Error('Search request failed');
      }

      const data = await response.json();
      setSearchResults(data);
    } catch (err) {
      console.error(err);
      setSearchError("Error performing search. Please try again.");
    } finally {
      setSearchLoading(false);
    }
  };

  return {
    searchQuery,
    setSearchQuery,
    searchResults,
    searchLoading,
    searchError,
    handleSubmit,
  };
};