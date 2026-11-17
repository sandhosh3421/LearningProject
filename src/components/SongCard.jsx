
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavourite } from "../features/favourites/favouritesSlice";

function SongCard({ song, index }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [updating, setUpdating] = useState(false);

  const storeSong = useSelector((state) =>
    state.songsInfo?.songs?.find(
      (item) => item.id === song.id
    )
  );

  const isFavourite =
    storeSong?.is_favorite ??
    song?.is_favorite ??
    song?.is_favourite ??
    false;

  const handleFavourite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (updating) return;

    setUpdating(true);

    try {
      await dispatch(
        toggleFavourite({
          song,
          currentlyFavourite: isFavourite,
        })
      ).unwrap();
    } catch (error) {
      console.error("Favourite update failed:", error);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div
      className="card h-100 mx-auto shadow-sm song-card"
      style={{ maxWidth: "350px", cursor: "pointer" }}
      onClick={() => navigate(`/songs/${song.id}`)}
    >
      <div className="card-body d-flex align-items-center gap-3">
        <div
          className="d-flex align-items-center justify-content-center rounded bg-primary-subtle"
          style={{
            height: "40px",
            width: "40px",
            flexShrink: 0,
          }}
        >
          <span>{index}</span>
        </div>

        <div className="flex-grow-1 overflow-hidden">
          <p className="mb-1 text-truncate">
            {song.title}
          </p>

          {song.title_thanglish && (
            <p className="mb-1 text-secondary text-truncate small">
              {song.title_thanglish}
            </p>
          )}
        </div>

        <button
          type="button"
          className="btn btn-link p-1"
          onClick={handleFavourite}
          disabled={updating}
          aria-label={
            isFavourite
              ? "Remove favourite"
              : "Add favourite"
          }
          aria-pressed={isFavourite}
        >
          <i
            className={`bi ${
              isFavourite ? "bi-heart-fill" : "bi-heart"
            }`}
            style={{ color: "red" }}
          />
        </button>
      </div>
    </div>
  );
}

export default SongCard;
