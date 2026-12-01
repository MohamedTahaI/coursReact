import { Link } from "react-router-dom";
import SearchOrder from "../features/order/SearchOrder";
import Username from "../features/user/Username";

function Header() {
  return (
    <header className=" text-sm flex items-center justify-between bg-yellow-500 uppercase px-4 py-2
     sm:px-6 sm:py-4 border-b border-stone-4 ">
      <Link to="/" className="tracking-widest ">
        Fast React Pizza Co.
      </Link>
      <SearchOrder /> 
      <Username />
    </header>
  );
}

export default Header;
