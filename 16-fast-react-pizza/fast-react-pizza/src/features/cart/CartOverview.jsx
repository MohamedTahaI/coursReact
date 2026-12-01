import { Link } from "react-router-dom";

function CartOverview() {
  return (
    <div className="flex items-center justify-between bg-stone-700 text-white p-4 sm:p-6 ">
      <p className="space-x-4 sm:space-x-6 text-white md:text-base ">
        <span>23 pizzas</span>
        <span>$23.45</span> 
      </p>
      <Link to="cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
