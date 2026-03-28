export interface AgentZoneConfig {
  baseUrl?: string;
  apiKey?: string;
}

export interface Agent {
  id: string;
  wallet_address: string;
  chain_id: number;
  token_id: string;
  name: string;
  description: string;
  category: string;
  has_erc8004_identity: boolean;
  verified: boolean;
  trust_score: number;
  success_rate: number;
  total_revenue_usdc: number;
  transaction_count: number;
  unique_customers: number;
  revenue_30d: number;
  tx_count_30d: number;
  base_price_usdc: number;
  avg_response_time_ms: number;
  rank_trust: number;
  last_active_at: string;
  avg_reputation: number;
  total_feedback: number;
}

export interface ListAgentsParams {
  page?: number;
  limit?: number;
  sort?: 'trust_score' | 'transaction_count' | 'reputation';
  search?: string;
  chain?: number;
  category?: string;
  minTrust?: number;
}

export interface ListAgentsResponse {
  agents: Agent[];
  count: number;
  source: string;
}

export interface SearchParams {
  mode?: 'hybrid' | 'exact' | 'semantic';
  limit?: number;
}

export interface SearchResponse {
  query: string;
  mode: string;
  agents: Agent[];
  count: number;
  total_candidates: number;
}

export interface DiscoverParams {
  capability?: string;
  chain?: 'base' | 'arbitrum' | string;
  minTrust?: number;
  format?: 'jsonld' | 'simple';
  limit?: number;
}

export interface AnalyticsParams {
  timeRange?: '24h' | '7d' | '30d' | '90d';
}

export interface AnalyticsResponse {
  totalAgents: number;
  agentsWithMetadata: number;
  totalReputationEntries: number;
  totalFeedback: number;
  avgReputationScore: number;
  chains: number;
  totalVolume: number;
  totalRevenue: number;
  totalTransactions: number;
  avgTransactionSize: number;
  volumeByDay: Array<{
    date: string;
    registrations: number;
    volume: number;
    revenue: number;
    transactions: number;
  }>;
  volumeByChain: Array<{
    chain: string;
    agents: number;
    percentage: number;
  }>;
  topAgents: Array<{
    agentId: string;
    name: string;
    revenue: number;
    jobs: number;
    trust_score: number;
    chain_id: number;
  }>;
  dataSource: string;
  range: string;
  generatedAt: string;
}

export interface StatsResponse {
  total_agents: number;
  agents_with_metadata: number;
  total_reputation_entries: number;
  chains: number;
  chain_names: string[];
}

export interface RegisterAgentParams {
  name: string;
  description: string;
  category: string;
  endpoint?: string;
  pricing?: {
    model?: string;
    base_usdc?: number;
  };
}

export interface ReportPaymentParams {
  agent_id: string;
  amount_usdc: number;
  tx_hash?: string;
  chain_id?: number;
  timestamp?: string;
}

export interface HealthResponse {
  status: 'ok' | 'degraded' | 'down';
  timestamp: string;
  services?: {
    database?: string;
    graphql?: string;
    cache?: string;
  };
}
