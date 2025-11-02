import { useState } from 'react';
import type { UploadData } from '../types';

export const useUpload = () => {
  const [file, setFile] = useState<File | null>(null);
  const [uploadData, setUploadData] = useState<UploadData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [uploadStep, setUploadStep] = useState<string>("");
  const [eventSource, setEventSource] = useState<EventSource | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    setFile(selectedFile);
    setUploadData(null);
    setError("");
    setUploadStep("");
    if (eventSource) eventSource.close();
  };

  const handleSubmit = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setUploadData(null);
    setError("");
    setUploadStep("Preparing upload...");

    const formData = new FormData();
    formData.append('image', file);

    try {
      const response = await fetch('http://localhost:3001/api/eye/upload', {
        method: 'POST',
        body: formData
      });
      const { jobId } = await response.json();

      if (!jobId) throw new Error("Did not receive a Job ID.");

      setUploadStep("Connecting to status stream...");

      const es = new EventSource(`http://localhost:3001/api/eye/upload/status/${jobId}`);
      setEventSource(es);

      es.onmessage = (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        
        if (data.type === 'status') {
          setUploadStep(data.message);
        } 
        else if (data.type === 'complete') {
          setUploadStep(data.message);
          setUploadData(data.data);
          setLoading(false);
          es.close();
        }
        else if (data.type === 'error') {
          setError(`Error: ${data.message}`);
          setLoading(false);
          es.close();
        }
      };

      es.onerror = () => {
        setError("Connection to status server failed.");
        setLoading(false);
        es.close();
      };
    } catch (err) {
      console.error(err);
      setError("Error starting upload. Please try again.");
      setLoading(false);
    }
  };

  return {
    file,
    uploadData,
    loading,
    error,
    uploadStep,
    handleFileChange,
    handleSubmit,
  };
};