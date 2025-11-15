import { useState, FormEvent } from 'react';
import { searchReleases } from '../services/api';
import { DiscogsSearchResult } from '../types/discogs';
import './SearchBar.css';

interface SearchBarProps {
  onSearch: (results: DiscogsSearchResult[]) => void;
  setIsLoading: (loading: boolean) => void;
}

function SearchBar({ onSearch, setIsLoading }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'release' | 'master' | 'artist'>('release');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!query.trim()) {
      setError('검색어를 입력해주세요');
      return;
    }

    setError(null);
    setIsLoading(true);

    try {
      const data = await searchReleases(query, searchType);
      onSearch(data.results);
    } catch (err) {
      setError('검색에 실패했습니다. 다시 시도해주세요.');
      console.error('Search error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="아티스트, 앨범명으로 검색..."
            className="search-input"
          />
          <select
            value={searchType}
            onChange={(e) => setSearchType(e.target.value as any)}
            className="search-type-select"
          >
            <option value="release">Release</option>
            <option value="master">Master</option>
            <option value="artist">Artist</option>
          </select>
          <button type="submit" className="search-button">
            검색
          </button>
        </div>
      </form>
      {error && <div className="error-message">{error}</div>}
    </div>
  );
}

export default SearchBar;


