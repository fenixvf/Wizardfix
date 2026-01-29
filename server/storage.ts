import { animes, episodes, genres, animeGenres, type Anime, type InsertAnime, type Episode, type InsertEpisode, type Genre } from "@shared/schema";
import { db } from "./db";
import { eq, ilike } from "drizzle-orm";

export interface IStorage {
  // Animes
  getAnimes(search?: string): Promise<Anime[]>;
  getAnime(id: number): Promise<Anime | undefined>;
  createAnime(anime: InsertAnime): Promise<Anime>;
  
  // Episodes
  getEpisodes(animeId: number): Promise<Episode[]>;
  getEpisode(id: number): Promise<Episode | undefined>;
  createEpisode(episode: InsertEpisode): Promise<Episode>;
  
  // Genres
  getGenres(): Promise<Genre[]>;
  createGenre(name: string): Promise<Genre>;
  addAnimeGenre(animeId: number, genreId: number): Promise<void>;
  getAnimeGenres(animeId: number): Promise<Genre[]>;
}

export class DatabaseStorage implements IStorage {
  async getAnimes(search?: string): Promise<Anime[]> {
    if (search) {
      return await db.select().from(animes).where(ilike(animes.title, `%${search}%`));
    }
    return await db.select().from(animes);
  }

  async getAnime(id: number): Promise<Anime | undefined> {
    const [anime] = await db.select().from(animes).where(eq(animes.id, id));
    return anime;
  }

  async createAnime(anime: InsertAnime): Promise<Anime> {
    const [newAnime] = await db.insert(animes).values(anime).returning();
    return newAnime;
  }

  async getEpisodes(animeId: number): Promise<Episode[]> {
    return await db.select().from(episodes).where(eq(episodes.animeId, animeId)).orderBy(episodes.number);
  }

  async getEpisode(id: number): Promise<Episode | undefined> {
    const [episode] = await db.select().from(episodes).where(eq(episodes.id, id));
    return episode;
  }

  async createEpisode(episode: InsertEpisode): Promise<Episode> {
    const [newEpisode] = await db.insert(episodes).values(episode).returning();
    return newEpisode;
  }

  async getGenres(): Promise<Genre[]> {
    return await db.select().from(genres);
  }

  async createGenre(name: string): Promise<Genre> {
    const [genre] = await db.insert(genres).values({ name }).returning();
    return genre;
  }

  async addAnimeGenre(animeId: number, genreId: number): Promise<void> {
    await db.insert(animeGenres).values({ animeId, genreId });
  }

  async getAnimeGenres(animeId: number): Promise<Genre[]> {
    const results = await db
      .select({
        id: genres.id,
        name: genres.name,
      })
      .from(animeGenres)
      .innerJoin(genres, eq(animeGenres.genreId, genres.id))
      .where(eq(animeGenres.animeId, animeId));
    return results;
  }
}

export const storage = new DatabaseStorage();
