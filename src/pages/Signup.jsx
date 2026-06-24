import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageNavigation from "../components/PageNavigation";

function Signup() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [company, setCompany] = useState("");
  const [agency, setAgency] = useState("Yes");
  const [photo, setPhoto] = useState("");

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setPhoto(reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const user = {
      fullName,
      phone,
      email,
      password,
      company,
      agency,
      photo,
    };

    localStorage.setItem("user", JSON.stringify(user));

    navigate("/profile");
  };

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
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Phone Number *</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Email Address *</label>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Password *</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Company Name</label>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Profile Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoUpload}
          />

          {photo && (
            <img
              src={photo}
              alt="preview"
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                objectFit: "cover",
                marginTop: "10px",
              }}
            />
          )}
        </div>

        <p style={{ fontWeight: "600" }}>
          Are you an Agency?*
        </p>

        <div className="radio-group">
          <label>
            <input
              type="radio"
              name="agency"
              checked={agency === "Yes"}
              onChange={() => setAgency("Yes")}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              name="agency"
              checked={agency === "No"}
              onChange={() => setAgency("No")}
            />
            No
          </label>
        </div>
      </div>

      <div style={{ marginTop: "auto" }}>
        <button
          className="btn primary"
          onClick={handleSubmit}
        >
          Create Account
        </button>
      </div>
    </div>
  );
}

export default Signup;