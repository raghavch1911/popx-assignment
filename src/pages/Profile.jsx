import "../styles/profile.css";

function Profile() {
  return (
    <div className="page">
      <div className="mobile-container">

        <div className="profile-header">
          Account Settings
        </div>

        <div className="profile-info">

          <img
            src="https://randomuser.me/api/portraits/women/44.jpg"
            alt="profile"
            className="profile-image"
          />

          <div>
            <h3>Marry Doe</h3>
            <p>marrydoe@gmail.com</p>
          </div>

        </div>

        <div className="profile-description">
          Lorem Ipsum Dolor Sit Amet, Consetetur
          Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et
          Dolore Magna Aliquyam Erat, Sed Diam
        </div>

      </div>
    </div>
  );
}

export default Profile;