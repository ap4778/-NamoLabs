import type { 
  IContactRepository, 
  ContactMessage, 
  ContactMessageInsert 
} from '../../domain/repositories/ContactRepository';

export class InMemoryContactRepository implements IContactRepository {
  private messages: ContactMessage[] = [];

  async submitContactMessage(message: ContactMessageInsert): Promise<{ success: boolean; error?: string }> {
    try {
      const newMessage: ContactMessage = {
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        status: 'unread',
        name: message.name,
        email: message.email,
        message: message.message
      };

      this.messages.push(newMessage);
      console.log('[InMemory] Contact message saved:', newMessage);
      
      return { success: true };
    } catch (err: any) {
      return { success: false, error: 'Failed to save to in-memory store' };
    }
  }

  async getMessages(): Promise<ContactMessage[]> {
    return [...this.messages].sort((a, b) => 
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }

  async updateMessageStatus(id: string, status: ContactMessage['status']): Promise<void> {
    const message = this.messages.find(m => m.id === id);
    if (!message) {
      throw new Error(`Message with ID ${id} not found.`);
    }
    message.status = status;
  }
}
