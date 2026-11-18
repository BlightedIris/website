/** @jsxImportSource react */
import { createRoot } from "react-dom/client";
import { Chrono } from "react-chrono";
import "react-chrono/dist/style.css";

const data = document.getElementById("timeline-data");
const container = document.getElementById("timeline");

if (data && container) {
	const items = JSON.parse(data.textContent ?? "[]");
	createRoot(container).render(
		<Chrono items={items} mode="HORIZONTAL" theme={{ primary: '#0079e6', cardBgColor: '#f5f5f5' }} />
	);
}
