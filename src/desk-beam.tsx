import { createRoot } from "react-dom/client";
import { TracingBeam } from "@/components/ui/tracing-beam";
import "@fontsource/redaction-35/latin-400.css";
import "./styles/desk-beam.css";

const mount = document.getElementById("desk-beam");
const article = document.getElementById("desk-chapters");

if (mount && article) {
  const targetRef = { current: article };
  createRoot(mount).render(<TracingBeam targetRef={targetRef} railClassName="left-0" />);
}
