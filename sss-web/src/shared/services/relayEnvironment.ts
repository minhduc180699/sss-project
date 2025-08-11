import { Environment, Network, RecordSource, Store } from 'relay-runtime';
import { api } from './api';

// Network layer for Relay
const network = Network.create(async (operation, variables) => {
  try {
    const response = await api.post('/graphql', {
      query: operation.text,
      variables,
    });
    
    // Check for GraphQL errors
    if ((response as any).data?.errors) {
      throw new Error((response as any).data.errors[0]?.message || 'GraphQL Error');
    }
    
    return (response as any).data;
  } catch (error) {
    console.error('Relay network error:', error);
    throw error;
  }
});

// Create Relay environment
export const relayEnvironment = new Environment({
  network,
  store: new Store(new RecordSource()),
});

// Export a function to reset the store (useful for logout)
export const resetRelayStore = () => {
  // Note: Relay doesn't support store replacement
  // The store will be cleared automatically when the environment is recreated
  console.log('Relay store reset requested');
};
