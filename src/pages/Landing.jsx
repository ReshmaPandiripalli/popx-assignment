import { useNavigate } from "react-router-dom";
import PageNavigation from "../components/PageNavigation";

function Landing() {
  const navigate = useNavigate();

  return (
    <div
      className="container"
      style={{
        height: "812px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Top Navigation */}
      <PageNavigation current={1} />

      {/* Content */}
      <div
        style={{
          marginTop: "auto",
        }}
      >
        <h1 className="title">Welcome to PopX</h1>

        <p className="subtitle">
          Lorem ipsum dolor sit amet,
          <br />
          consectetur adipiscing elit.
        </p>

        <button
          className="btn primary"
          style={{ marginTop: "30px" }}
          onClick={() => navigate("/signup")}
        >
          Create Account
        </button>

        <button
          className="btn secondary"
          style={{ marginTop: "12px" }}
          onClick={() => navigate("/login")}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  );
}

export default Landing;