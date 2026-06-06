import { useState, useEffect, useCallback } from 'react';
import type { ContactMessage } from '../domain/repositories/ContactRepository';
import { contactRepository } from '../infrastructure/container';

export function useContactMessages() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await contactRepository.getMessages();
      setMessages(data);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch messages');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const updateStatus = async (id: string, status: ContactMessage['status']) => {
    try {
      await contactRepository.updateMessageStatus(id, status);
      setMessages(prev => 
        prev.map(msg => msg.id === id ? { ...msg, status } : msg)
      );
    } catch (err: any) {
      setError(err.message || 'Failed to update message status');
    }
  };

  return {
    messages,
    loading,
    error,
    refresh: fetchMessages,
    updateStatus
  };
}
