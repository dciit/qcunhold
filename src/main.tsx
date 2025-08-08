import { createRoot } from "react-dom/client";
import "./index.css";
import Routers from "./router/Routers.tsx";

createRoot(document.getElementById("root")!).render(
    <Routers />
);
