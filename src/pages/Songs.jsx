
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import SongCard from "../components/SongCard";
import { fetchSongs } from "../features/songs/songsSlice";

const Songs = () => {
  const dispatch = useDispatch();

  const { songs, loading, error } = useSelector(
    (state) => state.songsInfo
  );

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Fetch songs only when the page needs them.
    if (!songs || songs.length === 0) {
      dispatch(fetchSongs());
    }
    console.log(songs);
  }, [dispatch, songs]);

  const filteredSongs = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    if (!search) return songs || [];

    return (songs || []).filter((song) => {
        const tamilTitle = song.title?.toLowerCase() || "";
        const englishTitle = song.title_thanglish?.toLowerCase() || "";

        return (
            tamilTitle.includes(search) ||
            englishTitle.includes(search)
        );
    });
  }, [songs, searchTerm]);

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="mb-0">Songs</h3>
        <span className="text-muted">
          {filteredSongs.length} songs
        </span>
      </div>

      {/* Search */}
      <div className="mb-3">
        <input
          type="search"
          className="form-control"
          placeholder="Search songs..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      {/* Loading */}
      {loading && songs.length === 0 && (
        <div className="text-center py-4">
          <div
            className="spinner-border"
            role="status"
            aria-label="Loading songs"
          />
          <p className="mt-2">Loading songs...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="alert alert-danger" role="alert">
          {typeof error === "string"
            ? error
            : "Unable to load songs. Please try again."}
        </div>
      )}

      {/* Song list */}
      {!loading && filteredSongs.length === 0 && (
        <div className="text-center py-4">
          <p className="text-muted">
            {searchTerm
              ? "No songs found."
              : "No songs available."}
          </p>
        </div>
      )}

      <div className="song-list row g-3">
        {filteredSongs.map((song, index) => (
          <div className="col-12 col-md-6 col-lg-4" key={song.id}>
            <SongCard song={song} index={index + 1} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Songs;
