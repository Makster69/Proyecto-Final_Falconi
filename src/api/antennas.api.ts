const API_BASE_URL: string = "https://6823c58065ba05803397d6df.mockapi.io/api/v1";
const ANTENNAS_ENDPOINT: string = `${API_BASE_URL}/antennas`;

import { AntennaSchema, type Antenna} from "../types/antenna.type";

export async function apiGetAntennas(): Promise<Antenna[]> {
    const response: Response = await fetch(ANTENNAS_ENDPOINT);
     if (!response.ok) {
    throw new Error(`GET antennas failed: ${response.status}`);
  }

  const data: unknown = await response.json();
  
  if (!Array.isArray(data)) {
    throw new Error("Invalid antennas response: expected array");
  }

  const parsed: Antenna[] = data.map((item: unknown) => AntennaSchema.parse(item));
  return parsed;
}

