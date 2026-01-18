import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landingpage from "./Landingpage";
import LoginForm from "./LoginForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/login" element={<LoginForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
