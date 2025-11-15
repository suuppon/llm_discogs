import { useState } from 'react';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults.tsx';
import ReleaseDetail from './components/ReleaseDetail.tsx';
import { DiscogsSearchResult } from './types/discogs';
import './App.css';

function App() {
  const [searchResults, setSearchResults] = useState<DiscogsSearchResult[]>([]);
  const [selectedRelease, setSelectedRelease] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (results: DiscogsSearchResult[]) => {
    setSearchResults(results);
    setSelectedRelease(null);
  };

  const handleSelectRelease = (id: number) => {
    setSelectedRelease(id);
  };

  const handleBackToResults = () => {
    setSelectedRelease(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎵 Discogs LP Search</h1>
        <p className="app-subtitle">바이닐 레코드 정보 검색</p>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} setIsLoading={setIsLoading} />
        
        {isLoading && (
          <div className="loading">검색 중...</div>
        )}

        {!selectedRelease ? (
          <SearchResults 
            results={searchResults} 
            onSelectRelease={handleSelectRelease}
          />
        ) : (
          <ReleaseDetail 
            releaseId={selectedRelease}
            onBack={handleBackToResults}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by Discogs API</p>
      </footer>
    </div>
  );
}

export default App;

