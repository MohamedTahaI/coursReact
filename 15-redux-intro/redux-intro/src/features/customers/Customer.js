import { useSelector } from "react-redux";

function Customer() {
  const customer = useSelector((state) => state.customer.fullName);

  return <h2>👋 Welcome, {!customer ? "Guest" : customer}</h2>;
}

export default Customer;
