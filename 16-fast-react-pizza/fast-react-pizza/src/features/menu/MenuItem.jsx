import ButtonYellow from "../../ui/ButtonYellow";
import { formatCurrency } from "../../utils/helpers";

function MenuItem({ pizza }) {
  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;

  return (
    <li className={`flex gap-4 border-2 border-r-8 rounded-xl border-yellow-300 mb-3 h-36 sm:h-48 
      hover:scale-105 hover:gap-12 transition-all duration-300 ease-in-out
     ${soldOut ? "opacity-50" : ""}`}>
      <img src={imageUrl} alt={name} className="rounded-l-xl " />
      <div className="flex grow flex-col p-4 mt-4">
        <p className=" text-base sm:text-xl text-yellow-600 font-semibold ">{name}</p>
        <p className="text-stone-500  text-sm sm:text-base ">{ingredients.join(", ")}</p>
        <div className="flex items-center justify-between mt-auto" >
          {!soldOut ? <p className="text-base sm:text-xl font-bold mt-auto">${formatCurrency(unitPrice)}</p>

            : <p className="text-stone-500 font-bold">Sold out</p>}

          <ButtonYellow type="small" className={`
            ${soldOut ? "bg-stone-400 cursor-not-allowed" : "bg-yellow-500 hover:bg-yellow-600"}`}
            disabled={soldOut}>
            Add to cart
          </ButtonYellow>
        </div>
      </div>
    </li>
  );
}

export default MenuItem;
