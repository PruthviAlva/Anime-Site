import { BrowserRouter, Routes, Route } from "react-router-dom";
import AnimeList from "./component/pages/animeList";
import Login from "./component/pages/login";
import ProtectedRoute from "./component/routes/protectedRoute";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <AnimeList />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
