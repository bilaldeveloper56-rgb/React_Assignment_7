import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import DashboardCard from "./Components/DashboardCard";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex">
      <div>
        <Sidebar />
      </div>
      <div className="flex-1">
        <div className="">
          <Header />
        </div>
        <div>
          <DashboardCard />
        </div>
      </div>
    </div>
  );
}

export default App;
