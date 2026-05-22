import "./index.css";
import CouponCard from "../CouponCard";
import { FaRegArrowAltCircleUp } from "react-icons/fa";
import { TfiWallet } from "react-icons/tfi";
export default function OrderSummary() {
  return (
    <div className="summary">
      <div className="container1">
        <h2>Order Summary</h2>
        <div className="card">
          <div className="left">
            <h1 className="price">
              ₹4,999{" "}
              <span>
                <p className="month">/month</p>
              </span>
            </h1>
            <p className="tag">Include 5,000 credits/mo.</p>
          </div>
          <div className="right">
            <p className="selectplan">SELECTED PLAN</p>
            <p className="planname">Startup</p>
          </div>
        </div>

        <button className="plan">
          <FaRegArrowAltCircleUp className="icon" />
          Upgrade to Growth Plan
        </button>
      </div>

      <div className="divider">
        <div className="wallet">
          <div className="wallet-text">
            <TfiWallet className="icon" />
            <div className="wallet-balance">
              <p className="balance">Wallet Balance</p>
              <p className="amount">₹500.00 available</p>
            </div>
          </div>

          <button className="apply">Apply</button>
        </div>

        <CouponCard />

        <div className="price">
          <div className="subtotal">
            <p className="subt">Subtotal</p>

            <p className="subt-p">₹14,999.00</p>
          </div>

          <div>
            <p className="subt">Tax (18% GST)</p>

            <p className="subt-p">₹1,079.64</p>
          </div>
        </div>

        <div className="total-card">
          <div className="total">
            <p className="total-text">Total due today</p>
            <p className="total-amount">16,078.64</p>
          </div>
        </div>

        <button className="payment-btn">Proceed to Payment</button>
      </div>
    </div>
  );
}
