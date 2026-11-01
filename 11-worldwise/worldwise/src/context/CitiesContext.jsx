import { createContext, useContext, useEffect, useReducer } from "react";


const CitiesContext = createContext();
const URL_CITIES = "http://localhost:9000";

const initialState = {
    cities: [],
    isLoading: false,
    currentCity: {},
    error: "",
};
function reduce(state, action) {
    switch (action.type) {
        case 'loading':
            return { ...state, isLoading: true };
        case 'cities/loaded':
            return { ...state, isLoading: false, cities: action.payload };
        case 'city/loaded':
            return { ...state, isLoading: false, currentCity: action.payload };
        case 'city/added':
            return { ...state, isLoading: false, cities: [...state.cities, action.payload] };
        case 'city/deleted':
            return { ...state, isLoading: false, cities: state.cities.filter(city => city.id !== action.payload) };
        case 'rejected':
            return { ...state, isLoading: false, error: action.payload };
        default:
            throw new Error(`Unknown action type: ${action.type}`);
    }
}

function CitiesProvider({ children }) {
    // const [cities, setCities] = useState([]);
    // const [isLoading, setIsLoading] = useState(false);
    // const [currentCity, setCurrentCity] = useState({});

    const [{ cities, isLoading, currentCity }, dispatch] = useReducer(reduce, initialState);

    useEffect(function () {
        async function fetchCities() {
            dispatch({ type: 'loading' });
            try {
                const res = await fetch(`${URL_CITIES}/cities`);
                const data = await res.json();
                dispatch({ type: 'cities/loaded', payload: data });
            } catch (err) {
                dispatch({ type: 'rejected', payload: " there was an error fetching the cities..." });
            }
        }

        fetchCities();
    }, []);

    async function getCity(id) {
        if (Number(id) === currentCity.id) return;
        dispatch({ type: 'loading' });

        try {
            const res = await fetch(`${URL_CITIES}/cities/${id}`);
            const data = await res.json();
            dispatch({ type: 'city/loaded', payload: data });
            console.log("Current city:", data);
        } catch (err) {
            dispatch({ type: 'rejected', payload: " there was an error fetching the city..." });
        }
    }

    async function creatNewCity(newCity) {
        dispatch({ type: 'loading' });

        try {
            const res = await fetch(`${URL_CITIES}/cities/`, {
                method: "POST",
                body: JSON.stringify(newCity),
                headers: {
                    "Content-Type": "application/json",
                },
            });
            const data = await res.json();
            dispatch({ type: 'city/added', payload: data });
        } catch (err) {
            dispatch({ type: 'rejected', payload: " there was an error creating the city..." });
        }
    }

    async function deleteCity(id) {
        dispatch({ type: 'loading' });
        try {
            const res = await fetch(`${URL_CITIES}/cities/${id}`, {
                method: "DELETE",
            });
            dispatch({ type: 'city/deleted', payload: id });
        } catch (err) {
            dispatch({ type: 'rejected', payload: " there was an error deleting the city..." });
        }
    }

    return (
        <CitiesContext.Provider value={{
            cities,
            isLoading,
            currentCity,
            getCity,
            creatNewCity,
            deleteCity
        }}>
            {children}
        </CitiesContext.Provider>
    );
}
function useCities() {
    const context = useContext(CitiesContext);
    if (context === undefined) {
        throw new Error("useCities must be used within a CitiesProvider");
    }
    return context;
}
export { CitiesProvider, useCities };