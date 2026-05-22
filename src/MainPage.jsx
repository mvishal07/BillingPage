import Navbar from "./components/Navbar";
import Billing from "./components/Billing";
import OrderSummary from "./components/OrderSummary";
import { FaArrowLeftLong } from "react-icons/fa6";
import "./index.css";
const MainPage = () => {
return (
<div className="page">

<Navbar />

<div className="back">
    <FaArrowLeftLong/>
    <p> Back to plans</p>

</div>

<div className="layout">

<Billing />

<OrderSummary />

</div>

</div>
);
};

export default MainPage;