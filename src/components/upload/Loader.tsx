import React from 'react';
import { Loader2 } from 'lucide-react';
import { Card, CardContent } from '../ui/card';

interface LoaderProps {
  step: string;
}

export const Loader: React.FC<LoaderProps> = ({ step }) => (
  <Card className="mt-8 border-blue-500/50 bg-linear-to-br from-neutral-900 to-neutral-800">
    <CardContent className="pt-6">
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="h-12 w-12 animate-spin text-blue-500" />
        <p className="text-lg font-semibold text-neutral-200">{step}</p>
      </div>
    </CardContent>
  </Card>
);