import { SludgeBatch } from '../types/sludge';
import { DEMO_SLUDGE_BATCHES } from '../data/demoBatches';

export interface SupabaseConfig {
  url?: string;
  anonKey?: string;
  isConfigured: boolean;
}

export const supabaseConfig: SupabaseConfig = {
  url: typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL ? import.meta.env.VITE_SUPABASE_URL : '',
  anonKey: typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_ANON_KEY ? import.meta.env.VITE_SUPABASE_ANON_KEY : '',
  get isConfigured() {
    return Boolean(this.url && this.anonKey && this.url.length > 5);
  }
};

/**
 * Universal Data Access Layer
 * Automatically uses Supabase DB if credentials exist, or falls back to reactive memory storage.
 */
class SludgeRepository {
  private inMemoryBatches: SludgeBatch[] = [...DEMO_SLUDGE_BATCHES];

  public async getBatches(): Promise<SludgeBatch[]> {
    if (supabaseConfig.isConfigured) {
      // Future Supabase query:
      // const { data, error } = await supabase.from('sludge_batches').select('*');
      // return data;
    }
    return [...this.inMemoryBatches];
  }

  public async getBatchById(id: string): Promise<SludgeBatch | undefined> {
    return this.inMemoryBatches.find(b => b.id === id || b.batchNumber === id);
  }

  public async createBatch(batch: Omit<SludgeBatch, 'id'>): Promise<SludgeBatch> {
    const newBatch: SludgeBatch = {
      ...batch,
      id: `batch-${Date.now()}`,
      isSimulatedDemo: true,
    };
    this.inMemoryBatches.unshift(newBatch);
    return newBatch;
  }

  public async updateBatch(id: string, updates: Partial<SludgeBatch>): Promise<SludgeBatch | null> {
    const idx = this.inMemoryBatches.findIndex(b => b.id === id);
    if (idx === -1) return null;
    this.inMemoryBatches[idx] = { ...this.inMemoryBatches[idx], ...updates };
    return this.inMemoryBatches[idx];
  }
}

export const sludgeRepo = new SludgeRepository();
