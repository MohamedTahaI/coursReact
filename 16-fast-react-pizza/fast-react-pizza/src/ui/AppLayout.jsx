import { Outlet, useNavigation } from "react-router-dom";
import CartOverview from "../features/cart/CartOverview";
import Header from "./Header";
import { Loader } from "./Loader";

function AppLayout() {
  const navigate = useNavigation();
  const isLoading = navigate.state === "loading";

  return (
    <div className="grid grid-rows-[auto_1fr_auto] h-screen ">

      {isLoading && <Loader />}
      <Header />

      <div className="overflow-y-scroll">
        <main className="max-w-3xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>

      <CartOverview /> 
    </div>
  );
}


export default AppLayout;
