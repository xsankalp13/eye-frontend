import React from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface SearchFormProps {
  query: string;
  loading: boolean;
  onQueryChange: (value: string) => void;
  onSubmit: () => void;
  onKeyPress: (e: React.KeyboardEvent<HTMLInputElement>) => void;
}

export const SearchForm: React.FC<SearchFormProps> = ({ 
  query, 
  loading, 
  onQueryChange, 
  onSubmit,
  onKeyPress 
}) => {
  return (
    <Card className="border-neutral-800 bg-neutral-900/50 backdrop-blur">
      <CardHeader>
        <CardTitle>Semantic Image Search</CardTitle>
        <CardDescription>
          Search for images using natural language descriptions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex gap-2">
          <Input
            type="text"
            placeholder="Describe the image you're looking for..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyPress={onKeyPress}
            disabled={loading}
            className="flex-1 bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500"
          />
          <Button
            onClick={onSubmit}
            disabled={loading || !query.trim()}
            className="bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};