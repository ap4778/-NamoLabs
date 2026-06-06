import type { IContactRepository } from '../domain/repositories/ContactRepository';
import type { IApplicationRepository } from '../domain/repositories/ApplicationRepository';

import { SupabaseContactRepository } from './supabase/SupabaseContactRepository';
import { SupabaseApplicationRepository } from './supabase/SupabaseApplicationRepository';

import { InMemoryContactRepository } from './memory/InMemoryContactRepository';

/**
 * Service Container
 * 
 * This container acts as a simple Service Locator. It exports the active
 * implementations of our domain repositories. By changing the exports here,
 * we can swap out the entire backend infrastructure (e.g., to InMemory versions)
 * without touching a single React component.
 */

// Toggle these to switch infrastructure seams
const useInMemory = false;

// We initialize the correct adapters based on environment/config
export const contactRepository: IContactRepository = useInMemory 
  ? new InMemoryContactRepository() 
  : new SupabaseContactRepository();

export const applicationRepository: IApplicationRepository = new SupabaseApplicationRepository();
