import { DiscogsSearchResult } from '../types/discogs';
import './SearchResults.css';

interface SearchResultsProps {
  results: DiscogsSearchResult[];
  onSelectRelease: (id: number) => void;
}

function SearchResults({ results, onSelectRelease }: SearchResultsProps) {
  if (results.length === 0) {
    return (
      <div className="no-results">
        <p>검색 결과가 없습니다.</p>
        <p>다른 검색어로 시도해보세요.</p>
      </div>
    );
  }

  return (
    <div className="search-results">
      <h2 className="results-title">검색 결과 ({results.length})</h2>
      <div className="results-grid">
        {results.map((result) => (
          <div
            key={result.id}
            className="result-card"
            onClick={() => onSelectRelease(result.id)}
          >
            <div className="result-image">
              {result.thumb || result.cover_image ? (
                <img 
                  src={result.thumb || result.cover_image} 
                  alt={result.title}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="150" height="150"%3E%3Crect fill="%23ddd" width="150" height="150"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="sans-serif"%3ENo Image%3C/text%3E%3C/svg%3E';
                  }}
                />
              ) : (
                <div className="no-image">No Image</div>
              )}
            </div>
            <div className="result-info">
              <h3 className="result-title">{result.title}</h3>
              {result.year && <p className="result-year">{result.year}</p>}
              {result.format && result.format.length > 0 && (
                <p className="result-format">{result.format.join(', ')}</p>
              )}
              {result.label && result.label.length > 0 && (
                <p className="result-label">{result.label[0]}</p>
              )}
              {result.genre && result.genre.length > 0 && (
                <div className="result-genres">
                  {result.genre.slice(0, 2).map((genre, idx) => (
                    <span key={idx} className="genre-tag">{genre}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchResults;

