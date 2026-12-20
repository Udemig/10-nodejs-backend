import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/shared/Sidebar";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Create from "./pages/Create";
import Edit from "./pages/Edit";
import Undefined from "./pages/Undefined";

const App = () => {
  return (
    <BrowserRouter>
      <div className="layout">
        <Sidebar />

        <main className="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tarif/:id" element={<Detail />} />
            <Route path="/ekle" element={<Create />} />
            <Route path="/düzenle/:id" element={<Edit />} />
            <Route path="*" element={<Undefined />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
