import { createRoot } from "react-dom/client";
import { TracingBeam } from "@/components/ui/tracing-beam";
import "@fontsource/oxanium/latin-700.css";
import "./styles/desk-beam.css";

const mount = document.getElementById("desk-beam");
const article = document.getElementById("desk-chapters");

if (mount && article) {
  const targetRef = { current: article };
  createRoot(mount).render(<TracingBeam targetRef={targetRef} railClassName="left-0" />);
}
