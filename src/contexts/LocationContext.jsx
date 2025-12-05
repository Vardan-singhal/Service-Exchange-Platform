import React, { createContext, useContext, useEffect, useState } from "react";
import { getCurrentPosition } from "../hooks/useGeolocation";

const LocationContext = createContext();

export function LocationProvider({ children }) {
  const [position, setPosition] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    getCurrentPosition()
      .then((pos) => mounted && setPosition(pos))
      .catch((err) => mounted && setError(err));
    return () => (mounted = false);
  }, []);

  return (
    <LocationContext.Provider value={{ position, error, setPosition }}>
      {children}
    </LocationContext.Provider>
  );
}

export const useLocation = () => useContext(LocationContext);
export default LocationContext;