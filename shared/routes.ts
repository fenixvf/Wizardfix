import { z } from 'zod';
import { insertAnimeSchema, insertEpisodeSchema, animes, episodes, genres } from './schema';

export const api = {
  animes: {
    list: {
      method: 'GET' as const,
      path: '/api/animes',
      input: z.object({
        search: z.string().optional(),
        genre: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof animes.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/animes/:id',
      responses: {
        200: z.custom<typeof animes.$inferSelect & { genres: string[] }>(),
        404: z.object({ message: z.string() }),
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/animes',
      input: insertAnimeSchema,
      responses: {
        201: z.custom<typeof animes.$inferSelect>(),
      },
    },
  },
  episodes: {
    list: {
      method: 'GET' as const,
      path: '/api/animes/:id/episodes',
      responses: {
        200: z.array(z.custom<typeof episodes.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/episodes/:id',
      responses: {
        200: z.custom<typeof episodes.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
  },
  genres: {
    list: {
      method: 'GET' as const,
      path: '/api/genres',
      responses: {
        200: z.array(z.custom<typeof genres.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
