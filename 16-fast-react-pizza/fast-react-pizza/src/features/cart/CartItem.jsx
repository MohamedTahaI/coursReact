import ButtonYellow from "../../ui/ButtonYellow";
import { formatCurrency } from "../../utils/helpers";

function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;

  return (
    <li className="sm:flex sm:items-center sm:justify-between border-2 rounded-2xl
     border-yellow-300 p-4 gap-4 hover:scale-105 hover:bg-yellow-50 transition-all duration-300 ease-in-out">
      <p className="font-semibold">
        {quantity}&times; {name}
      </p>
      <div className="flex items-center justify-between ">
        <p className="font-bold">{formatCurrency(totalPrice)}</p>
        <ButtonYellow type="small" className="ml-4">
          Remove
        </ButtonYellow>
      </div>
    </li>
  );
}

export default CartItem;
