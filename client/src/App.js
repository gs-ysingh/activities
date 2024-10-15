import React, { useState } from 'react';
import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';
import ActivityList from './components/ActivityList/ActivityList';
import './App.css';
import SearchInput from './components/SearchInput/SearchInput';
import useDebounce from './hooks/useDebounce';

const client = new ApolloClient({
  uri: 'http://localhost:4000/graphql',
  cache: new InMemoryCache(),
});

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <ApolloProvider client={client}>
      <div>
        <h1>Activity Search</h1>
        <SearchInput value={searchTerm} onChange={handleSearchChange} />
        <ActivityList keyword={debouncedSearchTerm} />
      </div>
    </ApolloProvider>
  );
};

export default App;
