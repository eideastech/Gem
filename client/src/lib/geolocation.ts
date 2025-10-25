export interface LocationData {
  country: string;
  countryCode: string;
  isLoading: boolean;
  error: string | null;
}

export async function detectUserLocation(): Promise<{ country: string; countryCode: string }> {
  try {
    // Using ipapi.co free API for geolocation (no API key required)
    const response = await fetch('https://ipapi.co/json/');
    
    if (!response.ok) {
      throw new Error('Failed to fetch location data');
    }
    
    const data = await response.json();
    
    return {
      country: data.country_name || 'Unknown',
      countryCode: data.country_code || 'XX',
    };
  } catch (error) {
    console.error('Geolocation detection error:', error);
    // Default to showing prices if detection fails
    return {
      country: 'Unknown',
      countryCode: 'XX',
    };
  }
}

export function shouldShowPrices(countryCode: string): boolean {
  // Hide prices for Sri Lanka (LK)
  return countryCode !== 'LK';
}
