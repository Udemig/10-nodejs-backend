import Footer from "./components/footer";
import Header from "./components/Header";
import Detail from "./pages/Detail";
import Form from "./pages/Form";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";

const App = () => {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Form />} />
        <Route path="/movie/:id" element={<Detail />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
