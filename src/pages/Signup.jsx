import { useNavigate } from "react-router-dom";
import PageNavigation from "../components/PageNavigation";

function Signup() {
  const navigate = useNavigate();

  return (
    <div
      className="container"
      style={{
        minHeight: "812px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <PageNavigation current={3} />

      <h1 className="title">
        Create your
        <br />
        PopX account
      </h1>

      <div style={{ marginTop: "20px" }}>
        <div className="input-group">
          <label>Full Name *</label>
          <input />
        </div>

        <div className="input-group">
          <label>Phone Number *</label>
          <input />
        </div>

        <div className="input-group">
          <label>Email Address *</label>
          <input />
        </div>

        <div className="input-group">
          <label>Password *</label>
          <input type="password" />
        </div>

        <div className="input-group">
          <label>Company Name</label>
          <input />
        </div>

        <p style={{ fontWeight: "600" }}>
          Are you an Agency?*
        </p>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="agency"
              defaultChecked
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
            />
            No
          </label>
        </div>
      </div>

      <div style={{ marginTop: "auto" }}>
        <button
          className="btn primary"
          onClick={() => navigate("/profile")}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;