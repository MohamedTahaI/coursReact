import { useSelector } from "react-redux";
import ButtonYellow from "../../ui/ButtonYellow";
import LinkButton from "../../ui/LinkButton";
import CartItem from "./CartItem";

const fakeCart = [
  {
    pizzaId: 12,
    name: "Mediterranean",
    quantity: 2,
    unitPrice: 16,
    totalPrice: 32,
  },
  {
    pizzaId: 6,
    name: "Vegetale",
    quantity: 1,
    unitPrice: 13,
    totalPrice: 13,
  },
  {
    pizzaId: 11,
    name: "Spinach and Mushroom",
    quantity: 1,
    unitPrice: 15,
    totalPrice: 15,
  },
];

function Cart() {
  const cart = fakeCart;
  const userName = useSelector((state) => state.user.userName);

  return (
    <div className="flex flex-col gap-4 px-4 py-6 sm:px-6 lg:px-8">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>
      <h2 className="mt-7 text-xl font-semibold">Your cart, {userName}</h2>
      <ul className="flex flex-col gap-2 my-2">
        {cart.map((item) => (<CartItem key={item.key} item={item} />))}
      </ul>
      <div>
        <ButtonYellow to="/order/new" type="primary" className="mr-4">
          Order pizzas
        </ButtonYellow>
        <ButtonYellow type="secondary" >
          Clear cart
        </ButtonYellow>
      </div>
    </div>
  );
}

export default Cart;
