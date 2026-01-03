import React from "react";

const Profile = ({ person }) => {
  // Defensive check (helps debugging)
  if (!person) {
    return <p>No profile data available</p>;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <img
        src={person.imgSrc}
        alt={person.fullName}
        style={{ width: "150px", borderRadius: "50%" }}
      />
      <h2>{person.fullName}</h2>
      <p>{person.bio}</p>
      <p>
        <strong>Profession:</strong> {person.profession}
      </p>
    </div>
  );
};

export default Profile;
