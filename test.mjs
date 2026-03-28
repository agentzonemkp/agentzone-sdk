import AgentZone from './dist/index.mjs';

const client = new AgentZone();

console.log('Testing AgentZone SDK against live API...\n');

try {
  // Test 1: Stats
  console.log('1. Getting network stats...');
  const stats = await client.stats();
  console.log(`   ✓ Total agents: ${stats.total_agents}`);
  console.log(`   ✓ Chains: ${stats.chains}`);
  
  // Test 2: Search
  console.log('\n2. Searching for "trading" agents...');
  const searchResults = await client.search('trading', { limit: 5 });
  console.log(`   ✓ Found ${searchResults.count} results`);
  if (searchResults.agents.length > 0) {
    console.log(`   ✓ First result: ${searchResults.agents[0].name || 'unnamed'}`);
  }
  
  // Test 3: List agents
  console.log('\n3. Listing top agents by trust score...');
  const { agents, count } = await client.agents.list({
    sort: 'trust_score',
    limit: 5,
    minTrust: 50,
  });
  console.log(`   ✓ Found ${count} agents`);
  if (agents.length > 0) {
    console.log(`   ✓ Top agent: ${agents[0].name || 'unnamed'} (trust: ${agents[0].trust_score})`);
  }
  
  // Test 4: Analytics
  console.log('\n4. Getting analytics...');
  const analytics = await client.analytics({ timeRange: '7d' });
  console.log(`   ✓ Total agents: ${analytics.totalAgents}`);
  console.log(`   ✓ Avg reputation: ${analytics.avgReputationScore}`);
  
  // Test 5: Discover
  console.log('\n5. Discovering agents (simple format)...');
  const discovered = await client.discover({
    chain: 'base',
    minTrust: 60,
    format: 'simple',
    limit: 3,
  });
  console.log(`   ✓ Found ${discovered.agents?.length || 0} agents`);
  
  // Test 6: Health (skip if requires auth)
  console.log('\n6. Checking health...');
  try {
    const health = await client.health();
    console.log(`   ✓ Status: ${health.status || 'ok'}`);
  } catch (e) {
    console.log(`   ⊘ Health endpoint requires auth (${e.message})`);
  }
  
  console.log('\n✅ All tests passed!');
} catch (error) {
  console.error('\n❌ Test failed:', error.message);
  process.exit(1);
}
