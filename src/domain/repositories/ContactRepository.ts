export interface ContactMessage {
  id: string;
  created_at: string;
  name: string;
  email: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
}

export type ContactMessageInsert = Omit<ContactMessage, 'id' | 'created_at' | 'status'>;

export interface IContactRepository {
  /**
   * Submit a new contact message from the frontend.
   */
  submitContactMessage(message: ContactMessageInsert): Promise<{ success: boolean; error?: string }>;

  /**
   * Fetch all contact messages (Admin only).
   */
  getMessages(): Promise<ContactMessage[]>;

  /**
   * Update the read/archived status of a message (Admin only).
   */
  updateMessageStatus(id: string, status: ContactMessage['status']): Promise<void>;
}
