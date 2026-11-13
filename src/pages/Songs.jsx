import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchSongs } from "../features/songs/songsSlice";
import SongCard from "../components/SongCard";
import api from "../services/api";
import { addFavourite, removeFavourite } from "../features/favourites/favouritesSlice";

const Songs = () => {
  const [filterString, setFilterString] = useState("");
  const [actionError, setActionError] = useState("");
  const dispatch = useDispatch();

  const { songs, loading, error } = useSelector((state) => state.songsInfo);

  useEffect(() => {
    dispatch(fetchSongs());
  }, [dispatch]);

  const filteredSongs = useMemo(() => {
    const query = filterString.trim().toLowerCase();
    return songs.filter((song) =>
      (song.title ?? "").toLowerCase().includes(query) ||
      (song.title_thanglish ?? "").toLowerCase().includes(query)
    );
  }, [songs, filterString]);

  const handleFavourite = async (song) => {
    setActionError("");
    try {
      await api.patch(`/songs/${song.id}`, {
        is_favorite: !song.is_favorite,
      });
      dispatch(fetchSongs());
    } catch (err) {
      setActionError(
        err.response?.data?.message || err.message || "Could not update favourite."
      );
    }
  };

  return (
    <>
      <div className="d-flex flex-column flex-md-row gap-3 justify-content-between align-items-md-center mb-4">
        <h4 className="mb-0">All songs catalog</h4>
        <input value={filterString} onChange={(event) => setFilterString(event.target.value)} className="form-control"
          style={{ maxWidth: "500px" }} id="songSearch" type="search" placeholder="Search songs..." aria-label="Search songs"/>
      </div>

      {loading && <p>Loading songs...</p>}
      {error && <p className="text-danger">{error}</p>}
      {actionError && <p className="text-danger">{actionError}</p>}

      {!loading && !error && (
        filteredSongs.length > 0 ? (
          <div className="row g-3">
            {filteredSongs.map((song, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={song.id}>
                <SongCard key={song.id} id={song.id} index={index + 1} title={song.title} subtitle={song.title_thanglish}
                  isFavourite={song.is_favorite} onFavour={() => dispatch(
                            song.is_favourite? removeFavourite(song.id): addFavourite(song.id))}/>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-secondary">No songs found.</p>
        )
      )}
    </>
  );
};

export default Songs;
