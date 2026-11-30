import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useNavigate, useLocation } from "react-router";

interface TransitionContextType {
  navigateWithTransition: (to: string) => void;
}

const TransitionContext = createContext<TransitionContextType>({
  navigateWithTransition: () => {},
});

export function usePageTransition() {
  return useContext(TransitionContext);
}

const COLS = 7;
const STAGGER = 60;
const ANIM_DUR = 400;
const ENTER_TOTAL = COLS * STAGGER + ANIM_DUR;

const PAGE_NAMES: Record<string, string> = {
  "/": "Work",
  "/about": "About",
  "/contact": "Contact",
  "/privacy": "Privacy",
};

const NAV_ORDER: Record<string, number> = {
  "/": 0,
  "/about": 1,
  "/contact": 2,
  "/privacy": 3,
};

function getPageName(path: string): string {
  if (PAGE_NAMES[path]) return PAGE_NAMES[path];
  if (path.startsWith("/work/")) {
    return path
      .split("/")
      .pop()!
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
  }
  return "Page";
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<"idle" | "enter" | "exit">("idle");
  const [pageName, setPageName] = useState("");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const navigate = useNavigate();
  const location = useLocation();
  const targetRef = useRef("");

  const navigateWithTransition = useCallback(
    (to: string) => {
      if (to === location.pathname || phase !== "idle") return;
      targetRef.current = to;
      setPageName(getPageName(to));

      const fromIdx = NAV_ORDER[location.pathname] ?? 0;
      const toIdx = NAV_ORDER[to] ?? 0;
      setDir(toIdx >= fromIdx ? "ltr" : "rtl");

      setPhase("enter");
    },
    [location.pathname, phase],
  );

  useEffect(() => {
    if (phase === "enter") {
      const t = setTimeout(() => {
        navigate(targetRef.current);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            setPhase("exit");
          });
        });
      }, ENTER_TOTAL);
      return () => clearTimeout(t);
    }
    if (phase === "exit") {
      const t = setTimeout(() => setPhase("idle"), ENTER_TOTAL);
      return () => clearTimeout(t);
    }
  }, [phase, navigate]);

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}
      {phase !== "idle" && (
        <div className={`page-curtain page-curtain--${dir}`} aria-hidden>
          {Array.from({ length: COLS }, (_, i) => (
            <div
              key={i}
              className={`page-curtain-col page-curtain-col--${phase}`}
              style={{ "--col-i": i } as React.CSSProperties}
            />
          ))}
          <span className="page-curtain-label display display-xl">
            {pageName}
          </span>
        </div>
      )}
    </TransitionContext.Provider>
  );
}
