import { useRef, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { ContactRoom } from "./components/ContactRoom";
import { RouteEffects } from "./components/RouteEffects";
import { Home } from "./pages/Home";
import { SidePages } from "./pages/SidePages";
import { Calendar } from "./pages/Calendar";
import { Speaking } from "./pages/Speaking";
import { HandwrittenIntro, shouldShowIntro } from "./components/HandwrittenIntro";

export default function App() {
  const location = useLocation();
  const pageRef = useRef<HTMLDivElement>(null);
  const returnFocusRef = useRef<HTMLButtonElement>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [introOpen, setIntroOpen] = useState(shouldShowIntro);
  const [contactReason, setContactReason] = useState<string | undefined>();

  const openContact = (trigger: HTMLButtonElement, reason?: string) => {
    returnFocusRef.current = trigger;
    setContactReason(reason);
    setContactOpen(true);
  };

  return (
    <>
      <RouteEffects />
      <div key={location.pathname} inert={introOpen}>
        <Routes location={location}>
          <Route path="/" element={<Home pageRef={pageRef} onOpenContact={openContact} />} />
          {(["ventures","about","writing","things"] as const).map(page=><Route key={page} path={"/"+page} element={<SidePages page={page} pageRef={pageRef} onOpenContact={openContact}/>}/>)}
          <Route path="/calendar" element={<Calendar pageRef={pageRef} />} />
          <Route path="/speaking" element={<Speaking pageRef={pageRef} onOpenContact={openContact} />} />
        </Routes>
      </div>
      {introOpen && <HandwrittenIntro onDone={() => setIntroOpen(false)} />}
      <ContactRoom isOpen={contactOpen} onClose={() => setContactOpen(false)} pageRef={pageRef} returnFocusRef={returnFocusRef} defaultReason={contactReason} />
    </>
  );
}

