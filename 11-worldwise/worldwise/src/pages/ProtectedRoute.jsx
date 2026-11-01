import { useEffect } from "react";
import { useFakeAuth } from "../context/FakeAuthContext";
import { useNavigate } from "react-router-dom";

export function ProtectedRoute({ children }) {
    const { isAuthenticated } = useFakeAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (!isAuthenticated) {
            navigate("/", { replace: true });
        }
    }, [isAuthenticated, navigate]);
    return  isAuthenticated ? children : null;
}