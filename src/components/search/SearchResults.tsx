import React from 'react';
import { CheckCircle2, FileImage, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import type { SearchResult } from '../../types';

interface SearchResultsProps {
  results: SearchResult;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ results }) => {
  return (
    <Card className="border-blue-500/50 bg-linear-to-br from-neutral-900 to-neutral-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-400">
          <CheckCircle2 className="h-5 w-5" />
          Search Results
        </CardTitle>
        <CardDescription className="text-neutral-400">
          Found {results.results.length} matching image{results.results.length !== 1 ? 's' : ''}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {results.results.length === 0 ? (
          <div className="text-center py-8 text-neutral-400">
            <FileImage className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>No images found matching your search.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {results.results.map((image, index) => (
              <div
                key={image.image_uuid}
                className="bg-neutral-800 rounded-lg overflow-hidden border border-neutral-700 hover:border-blue-500/50 transition-all group"
              >
                {/* Image Preview */}
                <div className="relative aspect-video bg-neutral-900 overflow-hidden">
                  <img
                    src={image.cloudinary_url}
                    alt={`Search result ${index + 1}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                    #{index + 1}
                  </div>
                </div>

                {/* Image Info */}
                <div className="p-4 space-y-3">
                  <div>
                    <p className="text-xs text-neutral-500 mb-1">Image UUID</p>
                    <p className="font-mono text-xs text-neutral-300 break-all">
                      {image.image_uuid}
                    </p>
                  </div>

                  {/* Metadata Preview (if available) */}
                  {image.metadata?.description?.summary && (
                    <div>
                      <p className="text-xs text-neutral-500 mb-1">Description</p>
                      <p className="text-sm text-neutral-300 line-clamp-2">
                        {image.metadata.description.summary}
                      </p>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2">
                    <a
                      href={image.cloudinary_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-md transition-colors"
                    >
                      <ExternalLink className="h-4 w-4" />
                      View Full Image
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};