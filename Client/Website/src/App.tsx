import { Outlet } from "react-router-dom";
import Header from "./includes/header";

function App() {
  return (
    <>
      <Header />
      <Outlet />
      
    </>
  );
}

export default App;
