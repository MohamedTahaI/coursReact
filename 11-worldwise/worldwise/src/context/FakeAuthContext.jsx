import { createContext, useContext, useReducer } from "react";

const FakeAuthContext = createContext();

const FAKE_USER = {
    name: "Jack",
    email: "taha@ex.com",
    password: "taha123",
    avatar: "https://i.pravatar.cc/100?u=zz",
};

const initialState = {
    user: null,
    isAuthenticated: false,
};

function reduce(state, action) {
    switch (action.type) {
        case 'login':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            };
        case 'logout':
            return {
                ...state,
                user: null,
                isAuthenticated: false
            };
        default:
            return state;
    }
}

function FakeAuthProvider({ children }) {
    const [{ user, isAuthenticated }, dispatch] = useReducer(reduce, initialState);

    function login(email, password) {
        // Login logic here
        if (email === FAKE_USER.email && password === FAKE_USER.password) {
            dispatch({ type: 'login', payload: FAKE_USER });
            console.log("Login successful");
        }
    }
    function logout() {
        // Logout logic here
        dispatch({ type: 'logout' });
    }
    return (
        <FakeAuthContext.Provider value={{
            user,
            isAuthenticated,
            login,
            logout
        }}>
            {children}
        </FakeAuthContext.Provider>
    );
}

function useFakeAuth() {
    const context = useContext(FakeAuthContext);
    if (context === undefined) {
        throw new Error("useFakeAuth must be used within a FakeAuthProvider");
    }
    return context;
}
export { FakeAuthProvider, useFakeAuth };