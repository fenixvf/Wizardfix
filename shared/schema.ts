import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";

export const animes = pgTable("animes", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  coverImage: text("cover_image").notNull(),
  bannerImage: text("banner_image").notNull(),
  rating: text("rating").default("N/A"),
  status: text("status").default("Ongoing"), // Ongoing, Completed
  type: text("type").default("TV"), // TV, Movie, OVA
  releaseYear: integer("release_year"),
});

export const episodes = pgTable("episodes", {
  id: serial("id").primaryKey(),
  animeId: integer("anime_id").notNull(),
  number: integer("number").notNull(),
  title: text("title").notNull(),
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url"),
});

export const genres = pgTable("genres", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
});

export const animeGenres = pgTable("anime_genres", {
  id: serial("id").primaryKey(),
  animeId: integer("anime_id").notNull(),
  genreId: integer("genre_id").notNull(),
});

// Relations
export const animesRelations = relations(animes, ({ many }) => ({
  episodes: many(episodes),
  animeGenres: many(animeGenres),
}));

export const episodesRelations = relations(episodes, ({ one }) => ({
  anime: one(animes, {
    fields: [episodes.animeId],
    references: [animes.id],
  }),
}));

export const animeGenresRelations = relations(animeGenres, ({ one }) => ({
  anime: one(animes, {
    fields: [animeGenres.animeId],
    references: [animes.id],
  }),
  genre: one(genres, {
    fields: [animeGenres.genreId],
    references: [genres.id],
  }),
}));

// Schemas
export const insertAnimeSchema = createInsertSchema(animes).omit({ id: true });
export const insertEpisodeSchema = createInsertSchema(episodes).omit({ id: true });
export const insertGenreSchema = createInsertSchema(genres).omit({ id: true });

// Types
export type Anime = typeof animes.$inferSelect;
export type InsertAnime = z.infer<typeof insertAnimeSchema>;
export type Episode = typeof episodes.$inferSelect;
export type InsertEpisode = z.infer<typeof insertEpisodeSchema>;
export type Genre = typeof genres.$inferSelect;
