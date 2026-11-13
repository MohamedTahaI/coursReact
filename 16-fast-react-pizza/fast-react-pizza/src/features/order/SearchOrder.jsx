import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
    const [query, setQuery] = useState("");
    const navigate = useNavigate();
    function handelSubmit(e) {
        e.preventDefault();
        if (!query) return;
        navigate(`/order/${query}`);
        setQuery("");
    }
    return (
        <div>
            <h1>Search Order</h1>
            <form
                onSubmit={handelSubmit}
            >
                <input
                    type="text"
                    placeholder="search order #"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </form>
        </div>
    );
}

export default SearchOrder;
