import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchFavourites } from "../features/favourites/favouritesSlice";
import SongCard from "../components/SongCard";

const Favourite = () => {
  const dispatch = useDispatch();
  const { favourites, loading, error } = useSelector(
    (state) => state.favouriteInfo
  );

  useEffect(() => {
    dispatch(fetchFavourites());
  }, [dispatch]);

  return (
    <>
      <h4 className="mb-4">Favourites</h4>
      {loading && <p>Loading favourites...</p>}
      {error && <p className="text-danger">{error}</p>}

      {!loading && !error && (
        favourites.length > 0 ? (
          <div className="row g-3">
            {favourites.map((song, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={song.id}>
                <SongCard 
                  key={song.id}
                  id={song.id}
                  index={index + 1}
                  title={song.title}
                  subtitle={song.title_thanglish}
                  isFavourite
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-secondary">You have no favourite songs yet.</p>
        )
      )}
    </>
  );
};

export default Favourite;
