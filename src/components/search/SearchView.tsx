import React from 'react';
import { XCircle } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import { SearchForm } from './SearchForm';
import { SearchResults } from './SearchResults';
import { useSearch } from '../../hooks/useSearch';

export const SearchView: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    searchResults,
    searchLoading,
    searchError,
    handleSubmit,
  } = useSearch();

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !searchLoading) {
      handleSubmit();
    }
  };

  return (
    <>
      <SearchForm
        query={searchQuery}
        loading={searchLoading}
        onQueryChange={setSearchQuery}
        onSubmit={handleSubmit}
        onKeyPress={handleKeyPress}
      />

      {searchError && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{searchError}</AlertDescription>
        </Alert>
      )}

      {searchResults && <SearchResults results={searchResults} />}
    </>
  );
};