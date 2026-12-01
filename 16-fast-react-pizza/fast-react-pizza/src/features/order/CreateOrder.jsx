import { createOrder } from "../../services/apiRestaurant";
import { Form, redirect, useActionData, useNavigation } from "react-router-dom";
import ButtonYellow from "../../ui/ButtonYellow";
import { useSelector } from "react-redux";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );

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

function CreateOrder() {

  const navigation = useNavigation();
  const isSubmitting = navigation.state === 'submitting';

  const fromErrors = useActionData();

  // const [withPriority, setWithPriority] = useState(false);
  const cart = fakeCart;
  const userName = useSelector((state) => state.user.userName);
  return (
    <div >
      <h2 className="text-2xl font-bold mb-4">Ready to order? Let's go!</h2>

      <Form method="POST" className="flex flex-col gap-4 ">

        <div className="flex flex-col gap-1 sm:items-center sm:flex-row ">
          <label className="sm:basis-32">First Name</label>
          <div className="grow">
            <input className="input" type="text" name="customer" required defaultValue={userName}/>
          </div>
        </div>

        <div className="flex flex-col gap-1 sm:items-center sm:flex-row ">
          <label className="sm:basis-32" >Phone number</label>
          <div className="grow" >
            <input className="input" type="tel" name="phone" required />
            {fromErrors?.phone && <p className="align-middle text-center grow-0
             mt-2 text-red-600 bg-red-200 p-2 rounded-full text-sm">{fromErrors.phone}</p>}
          </div>
        </div>

        <div className="flex flex-col gap-1 sm:items-center sm:flex-row " >
          <label className="sm:basis-32">Address</label>
          <div className="grow" >
            <input type="text" name="address" required
              className="input"
            />
          </div>
        </div>

        <div className="flex flex-row items-center gap-2  " >
          <input
            className="h-3 w-3 accent-yellow-500  
            focus:outline-none focus:ring focus:ring-yellow-200 focus:ring-offset-1"
            type="checkbox"
            name="priority"
            id="priority"
          // value={withPriority}
          // onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority" className="font-medium text-base text-stone-700">
            Want to yo give your order priority?
          </label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <ButtonYellow type="primary" disabled={isSubmitting} className="my-3">
            Order now
          </ButtonYellow>
        </div>

      </Form>
    </div>
  );
}

export async function action({ request }) {
  // 1. Get the form data
  // 2. Validate the data 
  const formData = await request.formData();
  const data = Object.fromEntries(formData);

  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "on",
  };

  const errors = {};
  if (!isValidPhone(order.phone)) errors.phone = "Please give a valid phone number";
  if (Object.keys(errors).length) {
    return errors;
  }

  const newOreder = await createOrder(order);
  return redirect(`/order/${newOreder.id}`);
}
export default CreateOrder;
