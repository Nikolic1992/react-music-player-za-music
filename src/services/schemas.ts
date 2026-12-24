import * as z from "zod/mini";

// Deezer returns null or omits the field when it has no preview or image.
const optionalUrl = z.pipe(
  z.nullish(z.string()),
  z.transform((url) => url || null),
);

export const trackSchema = z.object({
  id: z.number(),
  title: z.string(),
  duration: z.number(),
  preview: optionalUrl,
  artist: z.object({ name: z.string() }),
  album: z.object({
    title: z.string(),
    cover_medium: optionalUrl,
    cover_big: optionalUrl,
  }),
});

export const artistSchema = z.object({
  id: z.number(),
  name: z.string(),
  picture_medium: optionalUrl,
});

export const artistDetailsSchema = z.object({
  id: z.number(),
  name: z.string(),
  picture_big: optionalUrl,
  nb_fan: z.number(),
});

export const genreSchema = z.object({
  id: z.number(),
  name: z.string(),
  picture_medium: optionalUrl,
});

export const radioSchema = z.object({ id: z.number() });

export const listOf = <T extends z.ZodMiniType>(schema: T) => z.object({ data: z.array(schema) });

/** Radios can repeat a track, but the playlist identifies tracks by id. */
export const trackListSchema = z.pipe(
  listOf(trackSchema),
  z.transform(({ data }) => ({
    data: [...new Map(data.map((track) => [track.id, track])).values()],
  })),
);

export const chartSchema = z.object({
  tracks: trackListSchema,
  artists: listOf(artistSchema),
});

export const savedTrackIdsSchema = z.array(z.number());

export type Track = z.infer<typeof trackSchema>;
export type Artist = z.infer<typeof artistSchema>;
export type Genre = z.infer<typeof genreSchema>;
