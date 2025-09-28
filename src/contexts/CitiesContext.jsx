import {
  createContext,
  useEffect,
  useContext,
  useReducer,
  useCallback,
} from "react";

const BASE_URL = "http://localhost:9000";
const STORAGE_KEY = "worldwise-cities";

const CitiesContext = createContext();

// Helper functions for localStorage
function getStoredCities() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error loading cities from localStorage:", error);
    return [];
  }
}

function setStoredCities(cities) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
  } catch (error) {
    console.error("Error saving cities to localStorage:", error);
  }
}

// Check if we're in development (json-server available) or production (localStorage)
// Temporarily set to false to test localStorage mode locally
const isDevelopment = false; // import.meta.env.DEV;

const initialState = {
  cities: [],
  isLoading: false,
  currentCity: {},
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "loading":
      return { ...state, isLoading: true };

    case "cities/loaded":
      return {
        ...state,
        isLoading: false,
        cities: action.payload,
      };

    case "city/loaded":
      return { ...state, isLoading: false, currentCity: action.payload };

    case "city/created":
      return {
        ...state,
        isLoading: false,
        cities: [...state.cities, action.payload],
        currentCity: action.payload,
      };

    case "city/deleted":
      return {
        ...state,
        isLoading: false,
        cities: state.cities.filter((city) => city.id !== action.payload),
        currentCity: {},
      };

    case "rejected":
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    default:
      throw new Error("Unknown action type");
  }
}

function CitiesProvider({ children }) {
  const [{ cities, isLoading, currentCity, error }, dispatch] = useReducer(
    reducer,
    initialState
  );

  useEffect(function () {
    async function fetchCities() {
      dispatch({ type: "loading" });

      try {
        if (isDevelopment) {
          // Use json-server in development
          const res = await fetch(`${BASE_URL}/cities`);
          const data = await res.json();
          dispatch({ type: "cities/loaded", payload: data });
        } else {
          // Use localStorage in production
          const cities = getStoredCities();
          dispatch({ type: "cities/loaded", payload: cities });
        }
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading cities...",
        });
      }
    }
    fetchCities();
  }, []);

  const getCity = useCallback(
    async function getCity(id) {
      if (Number(id) === currentCity.id) return;

      dispatch({ type: "loading" });

      try {
        if (isDevelopment) {
          // Use json-server in development
          const res = await fetch(`${BASE_URL}/cities/${id}`);
          const data = await res.json();
          dispatch({ type: "city/loaded", payload: data });
        } else {
          // Use localStorage in production
          const cities = getStoredCities();
          const city = cities.find(c => c.id === Number(id));
          if (city) {
            dispatch({ type: "city/loaded", payload: city });
          } else {
            throw new Error("City not found");
          }
        }
      } catch {
        dispatch({
          type: "rejected",
          payload: "There was an error loading the city...",
        });
      }
    },
    [currentCity.id]
  );

  async function createCity(newCity) {
    dispatch({ type: "loading" });

    try {
      if (isDevelopment) {
        // Use json-server in development
        const res = await fetch(`${BASE_URL}/cities`, {
          method: "POST",
          body: JSON.stringify(newCity),
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        dispatch({ type: "city/created", payload: data });
      } else {
        // Use localStorage in production
        const cities = getStoredCities();
        const cityWithId = {
          ...newCity,
          id: Date.now() + Math.random() * 1000, // Simple ID generation
        };
        const updatedCities = [...cities, cityWithId];
        setStoredCities(updatedCities);
        dispatch({ type: "city/created", payload: cityWithId });
      }
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error creating the city...",
      });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "loading" });

    try {
      if (isDevelopment) {
        // Use json-server in development
        await fetch(`${BASE_URL}/cities/${id}`, {
          method: "DELETE",
        });
        dispatch({ type: "city/deleted", payload: id });
      } else {
        // Use localStorage in production
        const cities = getStoredCities();
        const updatedCities = cities.filter(city => city.id !== id);
        setStoredCities(updatedCities);
        dispatch({ type: "city/deleted", payload: id });
      }
    } catch {
      dispatch({
        type: "rejected",
        payload: "There was an error deleting the city...",
      });
    }
  }

  return (
    <CitiesContext.Provider
      value={{
        cities,
        isLoading,
        currentCity,
        error,
        getCity,
        createCity,
        deleteCity,
      }}
    >
      {children}
    </CitiesContext.Provider>
  );
}

function useCities() {
  const context = useContext(CitiesContext);
  if (context === undefined)
    throw new Error("CitiesContext was used outside the CitiesProvider");
  return context;
}

export { CitiesProvider, useCities };
