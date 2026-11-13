import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchSongs } from '../features/songs/songsSlice'
import SongCard from '../components/SongCard'
import { NavLink } from 'react-router-dom'

function Home() {
    const dispatch = useDispatch();

    const {songs, loading, error} = useSelector(
        (state) => state.songsInfo
    )

    useEffect(()=>{
        dispatch(fetchSongs());
    }, [dispatch]);

    const homeSongs = songs.slice(0,5);
  return (
    <>
        <div className="align-items-center p-3 border-bottom">
            <h4>Welcome to SongBook</h4>
            <p>Enjoy with your favourite songs</p>
        </div>
        <div className='p-2'>
            <div className="carousel-wrapper w-100 p-4">
                <div id='songsSlide' className="carousel slide" data-bs-ride='carousel' data-bs-autoplay='true' data-bs-interval='2000' data-bs-wrap='true'>
                    <div className="carousel-inner">
                    <div className="carousel-item active">
                        <img className='carousel-image' src="/assets/veggies1.webp" alt="Slide 1" />
                    </div>
                    <div className="carousel-item">
                        <img className='carousel-image' src="/assets/veggies.webp" alt="Slide 2" />
                    </div>
                    <div className="carousel-item">
                        <img className='carousel-image' src="/assets/veggies1.webp" alt="Slide 3" />
                    </div>
                    <div className="carousel-item">
                        <img className='carousel-image' src="/assets/veggies.webp" alt="Slide 4" />
                    </div>
                    <div className="carousel-item">
                        <img className='carousel-image' src="/assets/veggies1.webp" alt="Slide 5" />
                    </div>
                    <div className="carousel-item">
                        <img className='carousel-image' src="/assets/veggies.webp" alt="Slide 6" />
                    </div>
                    </div>
                    <div className="carousel-indicators">
                       {Array.from({ length: 6 }, (_, index) => (
                            <button
                            key={index}
                            className={index === 0 ? "active" : ""}
                            type="button"
                            data-bs-target="#songsSlide"
                            data-bs-slide-to={index}
                            aria-label={`Slide ${index + 1}`}
                            aria-current={index === 0 ? "true" : undefined}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div>
                <div className='d-flex align-items-center gap-3 my-3 w-75 mx-auto'>
                    <i className='bi bi-music-note-list pb-2 mb-2 bg-light rounded p-2'></i>
                    <div>
                        <h5 className='mb-0'>Latest Added Songs</h5>
                        <p style={{fontSize: '14px'}}>5 Songs</p>
                    </div>
                    <NavLink to='/songs' className='ms-auto bg-light p-2 rounded nav-link'>See All <i className='bi bi-arrow-right'></i></NavLink>
                </div>

                {loading && <p className='text-center'>Loading songs...</p>}
                {error && <p className='text-danger text-center'>{error}</p>}
                {!loading && !error && (
                    <div className="row g-3">
                        {homeSongs.length>0 ? (
                            homeSongs.map((song, index) => (
                                <div className='col-12 col-md-6 col-lg-4' key={song.id}>
                                    <SongCard key={song.id} id={song.id} index={index+1} title={song.title} subtitle={song.title_thanglish} />
                                </div>
                            ))
                        ):(
                            <p className='text-secondary text-center'>No songs available</p>
                        )}
                        <NavLink to='/songs' className="card nav-link p-4 shadow-sm col12 col-md-6 col-lg-4 mx-auto"
                        style={{maxWidth:'350px'}}>
                            <div className='d-flex gap-2'>
                                <i className='bi bi-collection-play-fill'></i><span>View All Songs</span><i className="bi bi-arrow-right"></i>
                            </div> 
                        </NavLink>
                    </div>
                )}
            </div>
        </div>
    </>
  );
}

export default Home