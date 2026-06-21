import { Outlet } from "react-router";
import "./Root.css";
import NavBar from "../Header/NavBar";

const Root = () => {
  return (
    <div className="container lg:w-[88%] mx-auto font-play">
      <NavBar />
      <Outlet />
    </div>
  );
};

export default Root;
