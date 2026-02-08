import { z } from "zod";

export const antennaStatusSchema = z.enum(["maintenance", "out_of_service", "active"]);

export const AntennaSchema = z.object({
  id: z.string(),
  name: z.string(),
  code: z.string(),
  operator: z.string(),
  type: z.string(),
  status: antennaStatusSchema,
  powerKw: z.number(),
  heightMts: z.number(),
  neighborhood: z.string(),
  latitude: z.number(),
  longitude: z.number(),
  installedAt: z.string(),  
});

export type Antenna = z.infer<typeof AntennaSchema>;
