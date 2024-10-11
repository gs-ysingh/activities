import React, { useState } from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import ActivityList from './components/ActivityList';
import './App.css'; // Import CSS for styling

// Initialize Apollo Client
const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql', // Replace with your server URL
  cache: new InMemoryCache(),
});

// Main App component
const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <ApolloProvider client={client}>
      <div>
        <h1>Activity Search</h1>
        <input
          type="text"
          placeholder="Search for activities..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <ActivityList keyword={searchTerm} />
      </div>
    </ApolloProvider>
  );
};

export default App;
