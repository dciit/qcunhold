// 
import { BrowserRouter, Route, Routes } from "react-router-dom";
// import { createContext } from "react";
import Home from "../pages/Home";
import Layout from "../pages/Layout";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import { base } from "../constant";
const Routers = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path={`${base}`} element={<Home />} />
          <Route path={`${base}/*`} element={<NotFound />} />
          <Route path={`${base}/home`} element={<Home />} />
                <Route path={`${base}/login`} element={<Login />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Routers;
