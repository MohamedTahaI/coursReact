import { useSelector } from "react-redux";
import CreateUser from "../features/user/CreateUser";
import ButtonYellow from "./ButtonYellow";

function Home() {
  const userName = useSelector((state)=> state.user.userName)
  return (
    <div className=" my-10 sm:my-16 text-center px-4 " >
      <h1 className="mb-8 text-xl font-bold text-center md:text-3xl ">
        The best pizza.
        <br />
        <p className="text-yellow-500">
          Straight out of the oven, straight to you.
        </p>
      </h1>
      { userName === "" ?  <CreateUser /> :
      <ButtonYellow to="/menu" type="primary" > continue ordering ,{userName} </ButtonYellow>
      }
     
    </div>
  );
}

export default Home;
