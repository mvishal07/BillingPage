import "./index.css";
import { IoMdSearch } from "react-icons/io";
import { IoDiamondOutline } from "react-icons/io5";
import { FaPlus } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { HiOutlineBars3 } from "react-icons/hi2";
function Navbar() {
  return (
    <div className="nav">
        <div className="searchbar">
      <input placeholder="Find influencers to collaborate with"  className="inputbar"/>
       <IoMdSearch className="search" />

       </div>
       

      <div className="actions">
        <button className="upgrade"><IoDiamondOutline/> Upgrade</button>

        <button className="campaign"><FaPlus/> Create Campaign</button>

        <div className="avatar">
          <CgProfile />
          <HiOutlineBars3 className="menu" />
        </div>
       
      </div>
    </div>
  );
}

export default Navbar;
