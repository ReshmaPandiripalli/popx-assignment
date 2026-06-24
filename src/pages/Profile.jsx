import PageNavigation from "../components/PageNavigation";

function Profile() {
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
            src="https://i.pravatar.cc/100"
            alt="profile"
            style={{
              width: "75px",
              height: "75px",
              borderRadius: "50%",
            }}
          />

          <div>
            <h3>Marry Doe</h3>
            <p>marrydoe@gmail.com</p>
          </div>
        </div>

        <p
          style={{
            marginTop: "20px",
            lineHeight: "1.7",
            color: "#555",
          }}
        >
          Lorem Ipsum Dolor Sit Amet, Consetetur
          Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat.
        </p>
      </div>
    </div>
  );
}

export default Profile;