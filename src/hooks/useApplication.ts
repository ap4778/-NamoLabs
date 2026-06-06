import { useState } from 'react';
import { applicationRepository } from '../infrastructure/container';

export interface UseApplicationSubmitParams {
  file: File | null;
  job_id: string; // The job title text
  full_name: string;
  email: string;
  phone: string;
  cover_letter: string;
}

export function useApplication() {
  const [uploading, setUploading] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const submit = async (params: UseApplicationSubmitParams) => {
    setUploading(false);
    setSubmitting(false);
    setError(null);
    setSuccess(false);

    try {
      let resume_url = '';

      // 1. Upload resume if one is provided
      if (params.file) {
        setUploading(true);
        try {
          resume_url = await applicationRepository.uploadResume(params.file, params.email);
        } finally {
          setUploading(false);
        }
      }

      // 2. Submit application details
      setSubmitting(true);
      try {
        await applicationRepository.submitApplication({
          job_id: params.job_id,
          full_name: params.full_name,
          email: params.email,
          phone: params.phone,
          resume_url,
          cover_letter: params.cover_letter,
        });
      } finally {
        setSubmitting(false);
      }

      setSuccess(true);
    } catch (err: unknown) {
      console.error('Application submission hook caught error:', err);
      const message = err instanceof Error ? err.message : 'An unexpected error occurred during submission.';
      setError(message);
    }
  };

  return {
    submit,
    uploading,
    submitting,
    error,
    success,
  };
}
