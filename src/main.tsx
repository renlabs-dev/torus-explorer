import React from 'react'
import ReactDOM from 'react-dom/client'
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client'
import App from './App'
import { GlobalStyle } from './styles/global'
import './index.css'; 

const getApolloClient = () => {
  // Check for environment variable first (for self-hosted setups)
  const customEndpoint = import.meta.env.VITE_GRAPHQL_ENDPOINT

  if (customEndpoint) {
    console.log('Using custom GraphQL endpoint:', customEndpoint)
    return new ApolloClient({
      uri: customEndpoint,
      cache: new InMemoryCache(),
    })
  }

  console.log('Using GraphQL endpoint:', uri)
  return new ApolloClient({
    uri,
    cache: new InMemoryCache(),
  })
}

const client = getApolloClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={client}>
      <GlobalStyle />
      <App />
    </ApolloProvider>
  </React.StrictMode>
)
