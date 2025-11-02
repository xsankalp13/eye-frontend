import React from 'react';
import { XCircle } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import { UploadForm } from './UploadForm';
import { UploadResults } from './UploadResults';
import { Loader } from './Loader';
import { useUpload } from '../../hooks/useUpload';

export const UploadView: React.FC = () => {
  const {
    file,
    uploadData,
    loading,
    error,
    uploadStep,
    handleFileChange,
    handleSubmit,
  } = useUpload();

  return (
    <>
      <UploadForm
        file={file}
        loading={loading}
        onFileChange={handleFileChange}
        onSubmit={handleSubmit}
      />

      {loading && <Loader step={uploadStep} />}

      {error && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {uploadData && <UploadResults data={uploadData} />}
    </>
  );
};