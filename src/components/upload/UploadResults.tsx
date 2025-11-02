import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import  type { UploadData } from '../../types';

interface UploadResultsProps {
  data: UploadData;
}

export const UploadResults: React.FC<UploadResultsProps> = ({ data }) => {
  return (
    <Card className="border-green-500/50 bg-linear-to-br from-neutral-900 to-neutral-800">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-400">
          <CheckCircle2 className="h-5 w-5" />
          Analysis Complete!
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="font-semibold text-neutral-400 text-sm">UUID:</p>
          <div className="p-3 bg-neutral-800 rounded-md font-mono text-sm break-all text-neutral-200">
            {data.image_uuid}
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-neutral-400 text-sm">Cloudinary URL:</p>
          <a
            href={data.cloudinary_url}
            target="_blank"
            rel="noopener noreferrer"
            className="block p-3 bg-neutral-800 rounded-md font-mono text-sm break-all text-blue-400 hover:text-blue-300 hover:underline transition-colors"
          >
            {data.cloudinary_url}
          </a>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-neutral-400 text-sm">AI Metadata:</p>
          <pre className="p-3 bg-neutral-800 rounded-md overflow-x-auto text-xs text-neutral-200 whitespace-pre-wrap wrap-break-word">
            {JSON.stringify(data.metadata, null, 2)}
          </pre>
        </div>
      </CardContent>
    </Card>
  );
};