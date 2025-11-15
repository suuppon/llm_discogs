export interface DiscogsSearchResult {
  id: number;
  type: string;
  title: string;
  year?: string;
  format?: string[];
  label?: string[];
  country?: string;
  genre?: string[];
  style?: string[];
  thumb?: string;
  cover_image?: string;
}

export interface DiscogsSearchResponse {
  results: DiscogsSearchResult[];
  pagination: {
    page: number;
    pages: number;
    per_page: number;
    items: number;
  };
}

export interface DiscogsArtist {
  name: string;
  id: number;
}

export interface DiscogsTrack {
  position: string;
  type_: string;
  title: string;
  duration: string;
}

export interface DiscogsImage {
  type: string;
  uri: string;
  resource_url: string;
  uri150: string;
  width: number;
  height: number;
}

export interface DiscogsReleaseDetail {
  id: number;
  title: string;
  artists: DiscogsArtist[];
  year: number;
  genres: string[];
  styles: string[];
  tracklist: DiscogsTrack[];
  images: DiscogsImage[];
  country: string;
  released: string;
  labels: Array<{
    name: string;
    catno: string;
  }>;
  formats: Array<{
    name: string;
    qty: string;
    descriptions?: string[];
  }>;
}


