import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Animes
  app.get(api.animes.list.path, async (req, res) => {
    const search = req.query.search as string | undefined;
    const animes = await storage.getAnimes(search);
    res.json(animes);
  });

  app.get(api.animes.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    const anime = await storage.getAnime(id);
    if (!anime) {
      return res.status(404).json({ message: "Anime not found" });
    }
    const genres = await storage.getAnimeGenres(id);
    res.json({ ...anime, genres: genres.map(g => g.name) });
  });

  app.post(api.animes.create.path, async (req, res) => {
    const input = api.animes.create.input.parse(req.body);
    const anime = await storage.createAnime(input);
    res.status(201).json(anime);
  });

  // Episodes
  app.get(api.episodes.list.path, async (req, res) => {
    const id = parseInt(req.params.id);
    const episodes = await storage.getEpisodes(id);
    res.json(episodes);
  });

  app.get(api.episodes.get.path, async (req, res) => {
    const id = parseInt(req.params.id);
    const episode = await storage.getEpisode(id);
    if (!episode) {
      return res.status(404).json({ message: "Episode not found" });
    }
    res.json(episode);
  });

  // Genres
  app.get(api.genres.list.path, async (req, res) => {
    const genres = await storage.getGenres();
    res.json(genres);
  });

  // Seed Data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingAnimes = await storage.getAnimes();
  if (existingAnimes.length === 0) {
    console.log("Seeding database...");
    
    // Create Genres
    const action = await storage.createGenre("Action");
    const fantasy = await storage.createGenre("Fantasy");
    const adventure = await storage.createGenre("Adventure");
    const magic = await storage.createGenre("Magic");

    // Anime 1: The Crystal Mage
    const anime1 = await storage.createAnime({
      title: "The Crystal Mage",
      description: "A young wizard discovers an ancient crystal that holds the power to save his kingdom from eternal darkness.",
      coverImage: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=500&q=80",
      bannerImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&q=80",
      rating: "8.5",
      status: "Ongoing",
      type: "TV",
      releaseYear: 2024
    });
    await storage.addAnimeGenre(anime1.id, fantasy.id);
    await storage.addAnimeGenre(anime1.id, magic.id);

    await storage.createEpisode({
      animeId: anime1.id,
      number: 1,
      title: "The Awakening",
      videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1630327384260-0391694f29d2?w=500&q=80"
    });
    await storage.createEpisode({
      animeId: anime1.id,
      number: 2,
      title: "First Spell",
      videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1515594297678-b118742d130a?w=500&q=80"
    });

    // Anime 2: Dungeon Quest
    const anime2 = await storage.createAnime({
      title: "Dungeon Quest",
      description: "A party of adventurers delves deep into the endless dungeon to find the lost artifacts of the old gods.",
      coverImage: "https://images.unsplash.com/photo-1533230689439-01824b20464f?w=500&q=80",
      bannerImage: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=1200&q=80",
      rating: "9.0",
      status: "Completed",
      type: "TV",
      releaseYear: 2023
    });
    await storage.addAnimeGenre(anime2.id, action.id);
    await storage.addAnimeGenre(anime2.id, adventure.id);

    await storage.createEpisode({
      animeId: anime2.id,
      number: 1,
      title: "Enter the Dungeon",
      videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      thumbnailUrl: "https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?w=500&q=80"
    });

    console.log("Database seeded successfully!");
  }
}
