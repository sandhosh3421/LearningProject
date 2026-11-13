import React from "react";
import { useNavigate } from "react-router-dom";

function SongCard({
  id,
  index,
  title,
  subtitle,
  isFavourite = false,
  onFavour,
}) {
  const navigate = useNavigate();
  return (
    <div className="card h-100 mx-auto shadow-sm song-card" style={{ maxWidth: "350px", cursor: "pointer" }} 
      onClick={() => navigate(`/songs/${id}`)}>
      <div className="card-body d-flex align-items-center gap-3">
        <div
          className="d-flex align-items-center justify-content-center rounded bg-primary-subtle"
          style={{ height: "40px", width: "40px", flexShrink: 0 }}
        >
          <span>{index}</span>
        </div>

        <div className="flex-grow-1 overflow-hidden">
          <p className="mb-1 text-truncate">{title}</p>
          {subtitle && (
            <p className="mb-0 text-secondary text-truncate small">
              {subtitle}
            </p>
          )}
        </div>

        <button
          type="button"
          className="btn btn-link p-1"
          onClick={(e) => {
            e.stopPropagation();
            onFavour?.();}}
          aria-label={isFavourite ? "Remove favourite" : "Add favourite"}
        >
          <i
            className={`bi ${isFavourite ? "bi-heart-fill" : "bi-heart"}`}
            style={{ color: "red" }}
          />
        </button>
      </div>
    </div>
  );
}

export default SongCard;