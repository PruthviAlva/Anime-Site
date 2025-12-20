import { BrowserRouter, Routes, Route } from "react-router-dom";
import AnimeList from './component/pages/animeList';
import Login from './component/pages/login';
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AnimeList />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
