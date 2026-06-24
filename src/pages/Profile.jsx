import { useEffect, useState } from "react";
import PageNavigation from "../components/PageNavigation";

function Profile() {
  const [user, setUser] = useState({});

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("user")
    );

    if (data) {
      setUser(data);
    }
  }, []);

  return (
    <div>
      <PageNavigation current={4} />

      <div
        style={{
          background: "white",
          padding: "20px",
          borderBottom: "1px solid #eee",
          fontWeight: "600",
          fontSize: "18px",
        }}
      >
        Account Settings
      </div>

      <div
        style={{
          background: "white",
          padding: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <img
            src={
              user.photo ||
              "https://i.pravatar.cc/100"
            }
            alt="profile"
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />

          <div>
            <h3>{user.fullName}</h3>
            <p>{user.email}</p>
          </div>
        </div>

        <div
          style={{
            marginTop: "20px",
            lineHeight: "1.8",
          }}
        >
          <p>
            <strong>Phone:</strong> {user.phone}
          </p>

          <p>
            <strong>Company:</strong> {user.company}
          </p>

          <p>
            <strong>Agency:</strong> {user.agency}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;