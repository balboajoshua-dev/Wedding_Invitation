import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {StaticWeddingPage} from "../app/static-page";
import "../app/globals.css";

const root=document.getElementById("root");
if(!root)throw new Error("The wedding page root element is missing.");
createRoot(root).render(<StrictMode><StaticWeddingPage/></StrictMode>);
