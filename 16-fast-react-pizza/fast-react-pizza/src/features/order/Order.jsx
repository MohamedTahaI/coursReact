// Test ID: IIDSAT

import { useLoaderData } from "react-router-dom";
import { getOrder } from "../../services/apiRestaurant";
import {
  calcMinutesLeft,
  formatCurrency,
  formatDate,
} from "../../utils/helpers";
import OrderItem from "./OrderItem";



function Order() {
  const order = useLoaderData();
  // Everyone can search for all orders, so for privacy reasons we're gonna gonna exclude names or address, these are only for the restaurant staff
  const {
    id,
    status,
    priority,
    priorityPrice,
    orderPrice,
    estimatedDelivery,
    cart,
  } = order;
  const deliveryIn = calcMinutesLeft(estimatedDelivery);

  return (
    <div className=" px-4 flex flex-col gap-6 sm:px-6 lg:px-8 sm:py-6 ">
      <div className="flex sm:items-center flex-col sm:flex-row sm:justify-between gap-1 mt-2 sm:mt-6 sm:gap-2 ">
        <h2 className="text-xl font-bold">Order #{id} Status </h2>

        <div className="flex gap-2 items-center text-white">
          {priority && <span className="bg-green-500 px-3 py-1 rounded-full font-semibold text-xs sm:text-sm" >Priority</span>}
          <span className="bg-red-500 px-3 py-1 rounded-full font-semibold text-xs w-28 sm:text-sm " >{status} order</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:justify-between gap-1 bg-stone-200 px-4 py-6 rounded-xl border-2 border-stone-300">
        <p className="font-semibold text-sm sm:text-base">
          {deliveryIn >= 0
            ? `Only ${calcMinutesLeft(estimatedDelivery)} minutes left 😃`
            : "Order should have arrived"}
        </p>
        <p className="text-sm sm:text-basefont-light">(Estimated delivery: {formatDate(estimatedDelivery)})</p>
      </div>
      <ul className="flex flex-col gap-2 ">
        {cart.map((item) => (<OrderItem key={item.key} item={item} />))}
      </ul>
      <div className="bg-stone-200 px-4 py-4 rounded-xl font-light border-2 border-stone-300">
        <p>Price pizza: {formatCurrency(orderPrice)}</p>
        {priority && <p>Price priority: {formatCurrency(priorityPrice)}</p>}
        <p className="text-xl font-semibold mt-4">To pay on delivery: {formatCurrency(orderPrice + priorityPrice)}</p>
      </div>
    </div>
  );
}

export async function loader({ params }) {
  const menu = await getOrder(params.orderId);
  return menu;
}

export default Order;
