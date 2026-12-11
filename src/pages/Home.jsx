
import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Carousel as BootstrapCarousel } from "bootstrap";
import { fetchSongs } from "../features/songs/songsSlice";
import SongCard from "../components/SongCard";
import { NavLink } from "react-router-dom";

const carouselImages = ["/assets/christmas.webp", "/assets/easter.webp", "/assets/goodFriday.webp", "/assets/pentecost.webp"];

function Home() {
    const carouselRef = useRef(null);

    const dispatch = useDispatch();

    // Get songs from Redux
    const {
        songs = [],
        loading = false,
        error = null
    } = useSelector((state) => state.songsInfo || {});

    // Fetch songs
    useEffect(() => {
        dispatch(fetchSongs());
    }, [dispatch]);

    const homeSongs = songs.slice(0, 20);

    // Initialize carousel after images are rendered
    useEffect(() => {
        const element = carouselRef.current;

        if (!element || carouselImages.length <= 1) return;

        const carousel = BootstrapCarousel.getOrCreateInstance(element, {
            interval: 3000,
            ride: "carousel",
            pause: false,
            wrap: true
        });

        carousel.cycle();

        return () => {
            carousel.dispose();
        };
    }, [carouselImages.length]);

    return (
        <>
            <div className="p-2">

                {/* Announcement Carousel */}
                {carouselImages.length > 0 && (
                    <div ref={carouselRef} id="homeCarousel" className="carousel slide" data-bs-interval="3000" >
                        {/* Carousel indicators */}
                        {carouselImages.length > 1 && (
                            <div className="carousel-indicators">
                                {carouselImages.map((image, index) => (
                                    <button type="button" key={`${image.id}-${image.index}-${index}`} data-bs-target="#homeCarousel" data-bs-slide-to={index}
                                        className={index === 0 ? "active" : ""} aria-current={index === 0 ? "true" : undefined} aria-label={`Slide ${index + 1}`} />
                                ))}
                            </div>
                        )}

                        {/* Carousel images */}
                        <div className="carousel-inner">
                            {carouselImages.map((image, index) => (
                                <div className={`carousel-item ${ index === 0 ? "active" : "" }`}
                                    key={image}>
                                    <img src={image} alt="Announcement banner" className="carousel-image" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Latest Added Songs */}
                <div>
                    <div className="d-flex align-items-center gap-3 my-3">
                        <i className="bi bi-music-note-list pb-2 mb-2 bg-light rounded p-2"></i>

                        <div>
                            <h5 className="mb-0">Latest Added Songs</h5>
                            <p style={{ fontSize: "14px" }}>{homeSongs.length} Songs</p>
                        </div>

                        <NavLink to="/songs" className="ms-auto bg-light p-2 rounded nav-link" >
                            See All <i className="bi bi-arrow-right"></i>
                        </NavLink>
                    </div>

                    {loading && (
                        <p className="text-center">Loading songs...</p>
                    )}

                    {error && (
                        <p className="text-danger text-center">{error}</p>
                    )}

                    {!loading && !error && (
                        <div className="row g-3">
                            {homeSongs.length > 0 ? (
                                homeSongs.map((song, index) => (
                                    <div className="col-12 col-md-6 col-lg-4" key={song.id} >
                                        <SongCard song={song} index={index + 1} />
                                    </div>
                                ))
                            ) : (
                                <p className="text-secondary text-center">
                                    No songs available
                                </p>
                            )}

                            <NavLink
                                to="/songs"
                                className="card nav-link p-4 shadow-sm col-12 col-md-6 col-lg-4 mx-auto"
                                style={{ maxWidth: "350px" }}
                            >
                                <div className="d-flex gap-2">
                                    <i className="bi bi-collection-play-fill"></i>
                                    <span>View All Songs</span>
                                    <i className="bi bi-arrow-right"></i>
                                </div>
                            </NavLink>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

export default Home;
