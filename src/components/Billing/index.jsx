import "./index.css";

const fields = [
  "Company Name",
  "Email",
  "GST Number",
  "PAN Number",
  "Premise/Huse no.",
  "Street",
  "State",
  "City",
  "Country",
  "Pincode",
];

const palceholders = [
  "abhigyan",
  "abhigyan.pandey@getreelax.com",
  "GST Number",
  "PAN Number",
  "Premise/Huse no.",
  "Street",
];

export default function Billing() {
  return (
    <div className="billing">
      <h2 className="heading1">Review your details</h2>

      <h4 className="heading2">Billing Information</h4>

      <div className="grid">
        <div className="field">
          <label>Company Name</label>

          <input placeholder="abhigyan" />
        </div>
          <div className="field">
        <label>Email</label>

        

        <input placeholder="abhigyan.pandey@getreelax.com" />
        </div>

  <div className="field">
        <label>
          GST Number <span>(Optional)</span>
        </label>

        <input placeholder="GST Number" />
        </div>

        <div className="field">

        <label>PAN Number</label>

        <input placeholder="PAN Number" />
        </div>

        <div className="field">

        <label>Premise/House no.</label>

        <input placeholder="Premise/Huse no." />
        </div>

        <div className="field">

        <label>Street</label>

        <input placeholder="Street" />
        </div>
            <div className="field">

        <label>State</label>

        <select  className="select">
          <option value="state">Select State</option>
          <option value="state2">State 2</option>
          <option value="state3">State 3</option>
        </select>
        </div>

        <div className="field">

        <label>City</label>

        <select  className="select">
          <option value="state">Select City</option>
          <option value="state2">State 2</option>
          <option value="state3">State 3</option>
        </select>
        </div>

        <div className="field">

        <label>Country</label>

        <input placeholder="India" />
        </div>

        <div className="field">

        <label>Pin Code</label>

        <input placeholder="Pincode" />
        </div>
      </div>
    <hr className="line"/>
      <div className="buttons">
        <button className="cancel">Cancel</button>

        <button className="save">Save Details</button>
      </div>
    </div>
  );
}
