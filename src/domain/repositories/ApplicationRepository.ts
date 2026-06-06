export interface ApplicationPayload {
  job_id: string;
  full_name: string;
  email: string;
  phone: string;
  resume_url: string;
  cover_letter: string;
}

export interface IApplicationRepository {
  /**
   * Uploads a resume and returns the storage path/URL.
   */
  uploadResume(file: File, email: string): Promise<string>;

  /**
   * Submits the full application payload to the database.
   */
  submitApplication(payload: ApplicationPayload): Promise<any>;

  /**
   * Retrieves a secure signed URL for an uploaded resume (Admin only).
   */
  getResumeSignedUrl(path: string): Promise<string>;

  /**
   * Retrieves all applications (Admin only).
   */
  getApplications(): Promise<any[]>;

  /**
   * Updates the status of an application (Admin only).
   */
  updateApplicationStatus(id: string, status: string): Promise<void>;
}
