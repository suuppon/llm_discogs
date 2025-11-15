import { useState, useEffect } from 'react';
import { getReleaseDetail } from '../services/api';
import { DiscogsReleaseDetail } from '../types/discogs';
import './ReleaseDetail.css';

interface ReleaseDetailProps {
  releaseId: number;
  onBack: () => void;
}

function ReleaseDetail({ releaseId, onBack }: ReleaseDetailProps) {
  const [release, setRelease] = useState<DiscogsReleaseDetail | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchRelease = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const data = await getReleaseDetail(releaseId);
        setRelease(data);
      } catch (err) {
        setError('릴리즈 정보를 불러오는데 실패했습니다.');
        console.error('Release detail error:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchRelease();
  }, [releaseId]);

  if (isLoading) {
    return <div className="loading">로딩 중...</div>;
  }

  if (error || !release) {
    return (
      <div className="error-container">
        <p>{error || '릴리즈 정보를 찾을 수 없습니다.'}</p>
        <button onClick={onBack} className="back-button">돌아가기</button>
      </div>
    );
  }

  return (
    <div className="release-detail">
      <button onClick={onBack} className="back-button">← 검색 결과로 돌아가기</button>
      
      <div className="detail-content">
        <div className="detail-images">
          {release.images && release.images.length > 0 ? (
            <>
              <div className="main-image">
                <img 
                  src={release.images[selectedImage].uri} 
                  alt={release.title}
                />
              </div>
              {release.images.length > 1 && (
                <div className="image-thumbnails">
                  {release.images.map((img, idx) => (
                    <img
                      key={idx}
                      src={img.uri150}
                      alt={`${release.title} ${idx + 1}`}
                      className={idx === selectedImage ? 'active' : ''}
                      onClick={() => setSelectedImage(idx)}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="no-image-large">No Image Available</div>
          )}
        </div>

        <div className="detail-info">
          <h1 className="detail-title">{release.title}</h1>
          
          {release.artists && release.artists.length > 0 && (
            <p className="detail-artists">
              {release.artists.map(a => a.name).join(', ')}
            </p>
          )}

          <div className="detail-meta">
            {release.year && <div className="meta-item"><strong>Year:</strong> {release.year}</div>}
            {release.country && <div className="meta-item"><strong>Country:</strong> {release.country}</div>}
            {release.released && <div className="meta-item"><strong>Released:</strong> {release.released}</div>}
          </div>

          {release.labels && release.labels.length > 0 && (
            <div className="detail-section">
              <h3>Label</h3>
              <p>{release.labels.map(l => `${l.name} (${l.catno})`).join(', ')}</p>
            </div>
          )}

          {release.formats && release.formats.length > 0 && (
            <div className="detail-section">
              <h3>Format</h3>
              {release.formats.map((format, idx) => (
                <div key={idx}>
                  {format.name} ({format.qty})
                  {format.descriptions && format.descriptions.length > 0 && (
                    <span> - {format.descriptions.join(', ')}</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {release.genres && release.genres.length > 0 && (
            <div className="detail-section">
              <h3>Genre</h3>
              <div className="tags">
                {release.genres.map((genre, idx) => (
                  <span key={idx} className="tag">{genre}</span>
                ))}
              </div>
            </div>
          )}

          {release.styles && release.styles.length > 0 && (
            <div className="detail-section">
              <h3>Style</h3>
              <div className="tags">
                {release.styles.map((style, idx) => (
                  <span key={idx} className="tag">{style}</span>
                ))}
              </div>
            </div>
          )}

          {release.tracklist && release.tracklist.length > 0 && (
            <div className="detail-section">
              <h3>Tracklist</h3>
              <div className="tracklist">
                {release.tracklist.map((track, idx) => (
                  <div key={idx} className="track-item">
                    <span className="track-position">{track.position}</span>
                    <span className="track-title">{track.title}</span>
                    {track.duration && <span className="track-duration">{track.duration}</span>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ReleaseDetail;


