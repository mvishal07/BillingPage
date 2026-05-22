import "./index.css";
import { MdOutlineDiscount } from "react-icons/md";
import { MdKeyboardArrowUp } from "react-icons/md";
export default function CouponCard() {
  return (
    <div className="coupon">
      <div className="header-bar">
        <div className="left-content">
          <MdOutlineDiscount />
          <h4>Apply Coupon</h4>
        </div>
        <button className="view">
          <MdKeyboardArrowUp />
        </button>
      </div>

      <div className="content">
        <div className="card1">
          <input placeholder="Enter coupon" className="coupon-entry" />

          <button className="coupon-apply">Apply</button>
        </div>

        <div className="card2">
          <div className="coupon-info">
            <div className="coupon-tag">
            <p className="coupon-name">WELCOME20</p>
            <p className="coupon-desc">20% off on your first month</p>
            </div>
            <input type="radio" className="coupon-radio" />
          </div>

           <div className="coupon-info2">
            <div className="coupon-tag">
            <p className="coupon-name">ANNUAL50</p>
            <p className="coupon-desc">50% off on annual plans</p>
            </div>
            <input type="radio" className="coupon-radio" />
          </div>
        </div>
      </div>

      
    </div>
  );
}
