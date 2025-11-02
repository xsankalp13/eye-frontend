import React from 'react';
import { Upload, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';

interface UploadFormProps {
  file: File | null;
  loading: boolean;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: () => void;
}

export const UploadForm: React.FC<UploadFormProps> = ({ 
  file, 
  loading, 
  onFileChange, 
  onSubmit 
}) => {
  return (
    <Card className="border-neutral-800 bg-neutral-900/50 backdrop-blur">
      <CardHeader>
        <CardTitle>Upload Image</CardTitle>
        <CardDescription>Select a JPEG or PNG image to analyze</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-center w-full">
            <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-neutral-700 border-dashed rounded-lg cursor-pointer bg-neutral-800 hover:bg-neutral-800/80 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-10 h-10 mb-3 text-neutral-400" />
                <p className="mb-2 text-sm text-neutral-400">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-neutral-500">JPEG or PNG (MAX. 10MB)</p>
                {file && (
                  <p className="mt-2 text-sm text-blue-400 font-medium">{file.name}</p>
                )}
              </div>
              <input
                type="file"
                className="hidden"
                accept="image/jpeg, image/png"
                onChange={onFileChange}
              />
            </label>
          </div>

          <Button
            onClick={onSubmit}
            disabled={loading || !file}
            className="w-full bg-linear-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                Upload & Analyze Image
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};