export interface DiscogsSearchRelease {
  id: number | string;
  title: string;
  artist: string;
  year?: number;
  country?: string;
  thumb?: string;
  uri?: string;
}