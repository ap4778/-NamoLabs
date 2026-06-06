import { supabase } from '../../lib/supabaseClient';
import type { 
  IContactRepository, 
  ContactMessage, 
  ContactMessageInsert 
} from '../../domain/repositories/ContactRepository';

export class SupabaseContactRepository implements IContactRepository {
  async submitContactMessage(message: ContactMessageInsert): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([{
          name: message.name,
          email: message.email,
          message: message.message
        }]);

      if (error) throw error;
      
      return { success: true };
    } catch (err: any) {
      console.error('Error submitting contact message:', err);
      return { success: false, error: err.message || 'Failed to submit message' };
    }
  }

  async getMessages(): Promise<ContactMessage[]> {
    const { data, error } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }

    return data || [];
  }

  async updateMessageStatus(id: string, status: ContactMessage['status']): Promise<void> {
    const { error } = await supabase
      .from('contact_messages')
      .update({ status })
      .eq('id', id);

    if (error) {
      console.error('Error updating message status:', error);
      throw error;
    }
  }
}
