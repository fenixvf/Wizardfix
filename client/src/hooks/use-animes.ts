import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { type InsertAnime, type InsertEpisode } from "@shared/schema";

// --- Animes ---

export function useAnimes(params?: { search?: string; genre?: string }) {
  return useQuery({
    queryKey: [api.animes.list.path, params],
    queryFn: async () => {
      const url = new URL(api.animes.list.path, window.location.origin);
      if (params?.search) url.searchParams.append("search", params.search);
      if (params?.genre) url.searchParams.append("genre", params.genre);
      
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error("Failed to fetch animes");
      return api.animes.list.responses[200].parse(await res.json());
    },
  });
}

export function useAnime(id: number) {
  return useQuery({
    queryKey: [api.animes.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.animes.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch anime details");
      return api.animes.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

export function useCreateAnime() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertAnime) => {
      const res = await fetch(api.animes.create.path, {
        method: api.animes.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create anime");
      return api.animes.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.animes.list.path] });
    },
  });
}

// --- Episodes ---

export function useEpisodes(animeId: number) {
  return useQuery({
    queryKey: [api.episodes.list.path, animeId],
    queryFn: async () => {
      const url = buildUrl(api.episodes.list.path, { id: animeId });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch episodes");
      return api.episodes.list.responses[200].parse(await res.json());
    },
    enabled: !!animeId,
  });
}

export function useEpisode(id: number) {
  return useQuery({
    queryKey: [api.episodes.get.path, id],
    queryFn: async () => {
      const url = buildUrl(api.episodes.get.path, { id });
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch episode");
      return api.episodes.get.responses[200].parse(await res.json());
    },
    enabled: !!id,
  });
}

// --- Genres ---

export function useGenres() {
  return useQuery({
    queryKey: [api.genres.list.path],
    queryFn: async () => {
      const res = await fetch(api.genres.list.path);
      if (!res.ok) throw new Error("Failed to fetch genres");
      return api.genres.list.responses[200].parse(await res.json());
    },
  });
}
