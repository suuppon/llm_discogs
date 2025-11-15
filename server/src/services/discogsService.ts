import type { DiscogsSearchRelease } from "../types/discogs";

export interface SearchParams {
  query: string;
  limit?: number;
}

/**
 * Temporary mock implementation
 * Later this will call the MCP server and map its reponse
 */
export async function searchReleasesWithMcp(
  params: SearchParams
): Promise<DiscogsSearchRelease[]> {

  const { query } = params;
  const lower = query.toLowerCase();

  const MOCK_DATA: DiscogsSearchRelease[] = [
    {
      id: 1,
      title: "Abbey Road",
      artist: "The Beatles",
      year: 1969,
      country: "UK",
    },
  ];
  
  return MOCK_DATA.filter(release => release.title.toLowerCase().includes(lower));
}