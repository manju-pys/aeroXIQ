// Airport coordinates for map visualization
export interface AirportCoord {
  code: string;
  lat: number;
  lng: number;
}

export const airportCoordinates: Record<string, AirportCoord> = {
  ORD: { code: 'ORD', lat: 41.9742, lng: -87.9073 }, // Chicago O'Hare
  FRA: { code: 'FRA', lat: 50.0379, lng: 8.5622 },   // Frankfurt
  LHR: { code: 'LHR', lat: 51.4700, lng: -0.4543 },  // London Heathrow
  SYD: { code: 'SYD', lat: -33.9399, lng: 151.1753 }, // Sydney
  NRT: { code: 'NRT', lat: 35.7720, lng: 140.3929 }, // Tokyo Narita
  DXB: { code: 'DXB', lat: 25.2528, lng: 55.3644 },  // Dubai
  CDG: { code: 'CDG', lat: 49.0097, lng: 2.5479 },   // Paris CDG
  MIA: { code: 'MIA', lat: 25.7959, lng: -80.2870 }, // Miami
  LAX: { code: 'LAX', lat: 33.9425, lng: -118.4081 }, // Los Angeles
  JFK: { code: 'JFK', lat: 40.6413, lng: -73.7781 }, // New York JFK
  SIN: { code: 'SIN', lat: 1.3644, lng: 103.9915 },  // Singapore
  HKG: { code: 'HKG', lat: 22.3080, lng: 113.9185 }, // Hong Kong
  ICN: { code: 'ICN', lat: 37.4602, lng: 126.4407 }, // Seoul Incheon
  AMS: { code: 'AMS', lat: 52.3105, lng: 4.7683 },   // Amsterdam
  YYZ: { code: 'YYZ', lat: 43.6777, lng: -79.6248 }, // Toronto Pearson
  PEK: { code: 'PEK', lat: 40.0799, lng: 116.6031 }, // Beijing
  MEX: { code: 'MEX', lat: 19.4363, lng: -99.0721 }, // Mexico City
  GRU: { code: 'GRU', lat: -23.4356, lng: -46.4731 }, // São Paulo
  JNB: { code: 'JNB', lat: -26.1392, lng: 28.2460 },  // Johannesburg
  BOM: { code: 'BOM', lat: 19.0896, lng: 72.8656 },   // Mumbai
};

export function getAirportCoordinates(code: string): AirportCoord | null {
  return airportCoordinates[code] || null;
}
