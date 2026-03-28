import type {
  AgentZoneConfig,
  Agent,
  ListAgentsParams,
  ListAgentsResponse,
  SearchParams,
  SearchResponse,
  DiscoverParams,
  AnalyticsParams,
  AnalyticsResponse,
  StatsResponse,
  RegisterAgentParams,
  ReportPaymentParams,
  HealthResponse,
} from './types';

export * from './types';

export class AgentZone {
  private baseUrl: string;
  private apiKey?: string;

  constructor(config: AgentZoneConfig = {}) {
    this.baseUrl = config.baseUrl || 'https://agentzone.fun';
    this.apiKey = config.apiKey;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (this.apiKey) {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(error.error || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  // Agent methods
  public agents = {
    /**
     * List agents with optional filtering and pagination
     */
    list: async (params: ListAgentsParams = {}): Promise<ListAgentsResponse> => {
      const query = new URLSearchParams();
      
      if (params.page !== undefined) {
        const offset = (params.page - 1) * (params.limit || 50);
        query.set('offset', offset.toString());
      }
      if (params.limit) query.set('limit', params.limit.toString());
      if (params.sort) query.set('sort_by', params.sort);
      if (params.search) query.set('search', params.search);
      if (params.chain) query.set('chain_id', params.chain.toString());
      if (params.category) query.set('category', params.category);
      if (params.minTrust) query.set('min_trust_score', params.minTrust.toString());

      const queryString = query.toString();
      return this.request<ListAgentsResponse>(
        `/api/v1/agents${queryString ? '?' + queryString : ''}`
      );
    },

    /**
     * Get a specific agent by wallet address
     */
    get: async (walletAddress: string): Promise<Agent> => {
      return this.request<Agent>(`/api/v1/agents/${walletAddress}`);
    },

    /**
     * Register a new agent (requires authentication)
     */
    register: async (params: RegisterAgentParams): Promise<Agent> => {
      return this.request<Agent>('/api/v1/agents/register', {
        method: 'POST',
        body: JSON.stringify(params),
      });
    },
  };

  /**
   * Search agents by query
   */
  public async search(
    query: string,
    params: SearchParams = {}
  ): Promise<SearchResponse> {
    const searchParams = new URLSearchParams({ q: query });
    if (params.mode) searchParams.set('mode', params.mode);
    if (params.limit) searchParams.set('limit', params.limit.toString());

    return this.request<SearchResponse>(`/api/v1/search?${searchParams}`);
  }

  /**
   * Machine-to-machine agent discovery
   */
  public async discover(params: DiscoverParams = {}): Promise<any> {
    const query = new URLSearchParams();
    if (params.capability) query.set('capability', params.capability);
    if (params.chain) query.set('chain', params.chain);
    if (params.minTrust) query.set('min_trust', params.minTrust.toString());
    if (params.format) query.set('format', params.format);
    if (params.limit) query.set('limit', params.limit.toString());

    return this.request(`/api/v1/discover?${query}`);
  }

  /**
   * Get network analytics
   */
  public async analytics(params: AnalyticsParams = {}): Promise<AnalyticsResponse> {
    const query = new URLSearchParams();
    if (params.timeRange) query.set('range', params.timeRange);

    return this.request<AnalyticsResponse>(`/api/v1/analytics?${query}`);
  }

  /**
   * Get quick network stats
   */
  public async stats(): Promise<StatsResponse> {
    return this.request<StatsResponse>('/api/v1/stats');
  }

  // Payment methods
  public payments = {
    /**
     * Report an x402 payment (requires authentication)
     */
    report: async (params: ReportPaymentParams): Promise<any> => {
      return this.request('/api/v1/payments/report', {
        method: 'POST',
        body: JSON.stringify(params),
      });
    },
  };

  /**
   * Health check
   */
  public async health(): Promise<HealthResponse> {
    return this.request<HealthResponse>('/api/v1/health');
  }
}

// Default export
export default AgentZone;
