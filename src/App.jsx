import { HashRouter, Route, Routes } from "react-router-dom";
import { MainPage } from "./modules/main/main";
import "./assets/styles/main.scss";
import { ServicesDetails } from "./modules/our-services/services-details/ServicesDetails";
import { CatalogDetails } from "./modules/catalog/catalog-details/CatalogDetails";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/services/:id" element={<ServicesDetails />} />
        <Route path="/catalog/:id" element={<CatalogDetails />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
