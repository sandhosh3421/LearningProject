
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";

function SongDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [song, setSong] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSongDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/songs/${id}`);

        console.log("Song API response:", response.data);

        setSong(response.data.song || response.data);
      } catch (err) {
        setError("Unable to load song lyrics.");
      } finally {
        setLoading(false);
      }
    };

    fetchSongDetails();
  }, [id]);

  if (loading) {
    return <p className="text-center py-5">Loading lyrics...</p>;
  }

  if (error || !song) {
    return (
      <div className="text-center py-5">
        <p className="text-danger">{error || "Song not found."}</p>
        <button className="btn btn-primary" onClick={() => navigate(-1)}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="song-details-page">
      <button
        className="btn btn-outline-primary mb-4"
        onClick={() => navigate(-1)}
      >
        <i className="bi bi-arrow-left me-2"></i>
        Back to Songs
      </button>

      <div className="card shadow-sm border-0">
        <div className="card-body p-4 p-md-5">

          <div className="text-center mb-4">
            <i className="bi bi-music-note-beamed text-primary fs-1"></i>

            <h3 className="fw-bold mt-3">{song.title}</h3>

            {song.title_thanglish && (
              <p className="text-secondary">
                {song.title_thanglish}
              </p>
            )}
          </div>

          <hr />

          <div className="lyrics-content text-center">
            {song.song_verses?.map((verse, index) => (
              <p key={verse.id || index} className="lyrics-verse">
                {verse.content}
              </p>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}

export default SongDetails;
