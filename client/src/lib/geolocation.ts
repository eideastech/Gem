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
      countryCode: data.country_code || 'UNKNOWN',
    };
  } catch (error) {
    console.error('Geolocation detection error:', error);
    // Default to hiding prices if detection fails (conservative approach)
    return {
      country: 'Unknown',
      countryCode: 'UNKNOWN',
    };
  }
}

export function shouldShowPrices(countryCode: string, isLoading: boolean): boolean {
  // Hide prices while loading or if country code is not yet determined
  if (isLoading || !countryCode || countryCode === 'UNKNOWN') {
    return false;
  }
  
  // Hide prices for Sri Lanka (LK)
  return countryCode !== 'LK';
}
