import React from "react";

function About() {
  return (
    <div className="container py-4 text-center">
      <div className="text-center mb-4">
        <i className="bi bi-music-note-beamed text-primary"
          style={{ fontSize: "45px" }}></i>
        <h3 className="mt-2 brand-title">About SongBook</h3>
      </div>

      <p>
        Welcome to SongBook! A simple platform to explore and enjoy
        Tamil Christian songs.
      </p>

      <p>
        Discover your favourite songs, save them for later, and
        stay updated with worship services and notifications.
      </p>

      <p>
        Our goal is to make worship songs easily accessible to everyone.
      </p>

      <p className="text-center fw-semibold mt-4">
        Let everything that has breath praise the Lord!
        <br />
        Psalm 150:6
      </p>
    </div>
  );
}

export default About;
