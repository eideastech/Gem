import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { detectUserLocation, shouldShowPrices, type LocationData } from '@/lib/geolocation';

interface LocationContextType extends LocationData {
  showPrices: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [locationData, setLocationData] = useState<LocationData>({
    country: '',
    countryCode: '',
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    async function fetchLocation() {
      try {
        const data = await detectUserLocation();
        setLocationData({
          country: data.country,
          countryCode: data.countryCode,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        setLocationData({
          country: 'Unknown',
          countryCode: 'XX',
          isLoading: false,
          error: 'Failed to detect location',
        });
      }
    }

    fetchLocation();
  }, []);

  const showPrices = shouldShowPrices(locationData.countryCode);

  return (
    <LocationContext.Provider value={{ ...locationData, showPrices }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocation must be used within a LocationProvider');
  }
  return context;
}
