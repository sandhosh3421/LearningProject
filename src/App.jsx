import React from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./components/MainLayout";
import Home from "./pages/Home";
import Songs from "./pages/Songs";
import Favourite from "./pages/Favourite";
import Notifications from "./pages/Notifications";
import About from "./pages/About";
import FeedBack from "./pages/FeedBack";
import Prayer from "./pages/Prayer";
import SongDetails from "./pages/SongDetails";

const App = () => (
  <>
  <div >
    <main>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/songs/:id" element={<SongDetails/>}/>
            <Route path="/favourite" element={<Favourite />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/prayer" element={<Prayer />}/>
            <Route path="/feedback" element={<FeedBack />}/>
            <Route path="/about" element={<About />} />
          </Route>
        </Routes>
      </main>
    </div>
  </>
);

export default App;
