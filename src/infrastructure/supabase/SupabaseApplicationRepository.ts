import { supabase } from '../../lib/supabaseClient';
import type { 
  IApplicationRepository, 
  ApplicationPayload 
} from '../../domain/repositories/ApplicationRepository';

// Allowed MIME types and their corresponding file extensions
const ALLOWED_FILES: Record<string, string[]> = {
  'application/pdf': ['.pdf'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
};

/**
 * Validates the file extension and MIME type together for security.
 */
function validateFile(file: File) {
  // Max size check: 5MB
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    throw new Error('File size exceeds the 5MB limit.');
  }

  const mimeType = file.type.toLowerCase();
  const allowedExtensions = ALLOWED_FILES[mimeType];

  if (!allowedExtensions) {
    throw new Error('Unsupported file type. Only PDF, DOC, and DOCX files are allowed.');
  }

  const extensionMatch = allowedExtensions.some(ext =>
    file.name.toLowerCase().endsWith(ext)
  );

  if (!extensionMatch) {
    throw new Error('File extension does not match its actual contents.');
  }
}

/**
 * Sanitizes a string to allow only alphanumeric, hyphen, underscore, and dot.
 */
function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9.\-_]/g, '');
}

export class SupabaseApplicationRepository implements IApplicationRepository {
  async uploadResume(file: File, email: string): Promise<string> {
    // 1. Run security validations on the file
    validateFile(file);

    // 2. Sanitize inputs for file path construction
    const sanitizedEmail = email.toLowerCase().replace(/[^a-z0-9.\-_@]/g, '');
    const sanitizedName = sanitizeFileName(file.name);
    const timestamp = Date.now();

    const filePath = `${sanitizedEmail}-${timestamp}-${sanitizedName}`;

    // 3. Upload to Supabase 'resumes' bucket
    const { data, error } = await supabase.storage
      .from('resumes')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('Supabase storage upload error:', error);
      throw new Error(error.message || 'Failed to upload resume to storage.');
    }

    if (!data?.path) {
      throw new Error('Failed to retrieve the storage path after upload.');
    }

    return data.path;
  }

  async submitApplication(payload: ApplicationPayload): Promise<any> {
    // 1. Input sanitization (trim all fields)
    const job_id = payload.job_id.trim();
    const full_name = payload.full_name.trim();
    const email = payload.email.trim();
    const phone = payload.phone.trim();
    const resume_url = payload.resume_url.trim();
    const cover_letter = payload.cover_letter.trim();

    // 2. Format Validations
    const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
    if (!emailRegex.test(email)) {
      throw new Error('Invalid email address format.');
    }

    const phoneRegex = /^[0-9\s+\-()]+$/;
    if (phone && !phoneRegex.test(phone)) {
      throw new Error('Phone number contains invalid characters. Only digits, spaces, +, -, and () are allowed.');
    }

    // 3. Character limit checks
    if (full_name.length > 100) {
      throw new Error('Full name must be 100 characters or less.');
    }
    if (email.length > 254) {
      throw new Error('Email address must be 254 characters or less.');
    }
    if (phone.length > 20) {
      throw new Error('Phone number must be 20 characters or less.');
    }
    if (cover_letter.length > 5000) {
      throw new Error('Cover letter / project details must be 5000 characters or less.');
    }

    // 4. Parameterized Insert into Supabase 'applications' table
    const { data, error } = await supabase
      .from('applications')
      .insert([
        {
          job_id,
          full_name,
          email,
          phone,
          resume_url,
          cover_letter,
          status: 'pending', 
        },
      ]);

    if (error) {
      console.error('Supabase DB insertion error:', error);
      throw new Error(error.message || 'Failed to submit application to database.');
    }

    return data;
  }

  async getResumeSignedUrl(path: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('resumes')
      .createSignedUrl(path, 60 * 15);

    if (error) {
      console.error('Supabase signed URL error:', error);
      throw new Error(error.message || 'Failed to generate access URL for resume.');
    }

    if (!data?.signedUrl) {
      throw new Error('Failed to retrieve the signed URL.');
    }

    return data.signedUrl;
  }

  async getApplications(): Promise<any[]> {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .order('applied_at', { ascending: false });

    if (error) {
      console.error('Error fetching applications:', error);
      throw error;
    }

    return data || [];
  }

  async updateApplicationStatus(id: string, status: string): Promise<void> {
    const { error } = await supabase
      .from('applications')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Error updating application status:', error);
      throw error;
    }
  }
}
