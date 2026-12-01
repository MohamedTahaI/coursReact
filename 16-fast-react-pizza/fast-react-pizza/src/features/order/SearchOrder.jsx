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
        <div className="flex items-center justify-between gap-5 ">
            <form
                onSubmit={handelSubmit}
            >
                <input
                    type="text"
                    placeholder="search order #"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="rounded-full px-4 py-1 bg-yellow-100  text-sm 
                    w-28 sm:w-56 sm:focus:w-72 
                    focus:outline-none focus:ring-2 focus:ring-yellow-500  focus:ring-offset-2
                    hover:placeholder:text-stone-500 duration-300 transition-all
                    placeholder:text-stone-400 placeholder:transition-all placeholder:duration-400"
                />
            </form>
        </div>
    );
}

export default SearchOrder;
