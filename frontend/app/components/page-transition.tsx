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
// The reveal after the page name takes 62.5% of the time (see .page-curtain-col--exit).
const EXIT_TOTAL = ENTER_TOTAL * 0.625;

const PAGE_NAMES: Record<string, string> = {
  "/": "Home",
  "/work": "Work",
  "/about": "About",
  "/stack": "Stack",
  "/process": "Process",
  "/contact": "Contact",
  "/privacy": "Privacy",
};

const NAV_ORDER: Record<string, number> = {
  "/": 0,
  "/work": 1,
  "/about": 2,
  "/stack": 3,
  "/process": 4,
  "/contact": 5,
  "/privacy": 6,
};

function splitTarget(to: string) {
  const [path, hash = ""] = to.split("#");
  return { path: path || "/", hash };
}

function getPageName(to: string): string {
  const { path, hash } = splitTarget(to);
  if (hash) return hash.charAt(0).toUpperCase() + hash.slice(1);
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

function scrollToHash(hash: string, smooth: boolean) {
  const el = hash ? document.getElementById(hash) : null;
  const behavior: ScrollBehavior = smooth ? "smooth" : "instant";
  if (el) el.scrollIntoView({ behavior, block: "start" });
  else if (!hash) window.scrollTo({ top: 0, behavior });
}

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [phase, setPhase] = useState<"idle" | "enter" | "exit">("idle");
  const [pageName, setPageName] = useState("");
  const [targetPath, setTargetPath] = useState("");
  const [dir, setDir] = useState<"ltr" | "rtl">("ltr");
  const navigate = useNavigate();
  const location = useLocation();
  const targetRef = useRef("");

  const navigateWithTransition = useCallback(
    (to: string) => {
      if (phase !== "idle") return;
      const { path, hash } = splitTarget(to);

      // Same page: just scroll to the section, no curtain.
      if (path === location.pathname) {
        if (hash !== location.hash.slice(1)) {
          navigate(to, { preventScrollReset: true });
        }
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        scrollToHash(hash, !reduced);
        return;
      }

      targetRef.current = to;
      setPageName(getPageName(to));
      setTargetPath(to);

      const order = (p: string) => NAV_ORDER[p] ?? (p.startsWith("/work/") ? 1.5 : 0);
      const fromIdx = order(location.pathname);
      const toIdx = order(path);
      setDir(toIdx >= fromIdx ? "ltr" : "rtl");

      setPhase("enter");
    },
    [location.pathname, location.hash, navigate, phase],
  );

  useEffect(() => {
    if (phase === "enter") {
      const t = setTimeout(async () => {
        // navigate() resolves once the (lazy) route has loaded and rendered.
        await navigate(targetRef.current);
        requestAnimationFrame(() => {
          scrollToHash(splitTarget(targetRef.current).hash, false);
          setPhase("exit");
        });
      }, ENTER_TOTAL);
      return () => clearTimeout(t);
    }
    if (phase === "exit") {
      const t = setTimeout(() => setPhase("idle"), EXIT_TOTAL);
      return () => clearTimeout(t);
    }
  }, [phase, navigate]);

  return (
    <TransitionContext.Provider value={{ navigateWithTransition }}>
      {children}
      {phase !== "idle" && (
        <div className={`page-curtain page-curtain--${dir} page-curtain--${phase}`} aria-hidden>
          {Array.from({ length: COLS }, (_, i) => (
            <div
              key={i}
              className={`page-curtain-col page-curtain-col--${phase}`}
              style={{ "--col-i": i } as React.CSSProperties}
            />
          ))}
          <span className="page-curtain-label">
            <span className="code">GET {targetPath}</span>
            <span className="h h-xxl">{pageName}</span>
          </span>
        </div>
      )}
    </TransitionContext.Provider>
  );
}
