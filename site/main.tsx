import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { Splash } from "@/layouts/lasavia/splash/splash";

import "./styles.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<Splash />
	</StrictMode>,
);
