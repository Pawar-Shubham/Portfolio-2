import { Link, type LinkProps } from "react-router";
import { usePageTransition } from "@/components/page-transition";

/** Internal link that runs the page-curtain transition (or smooth-scrolls on the same page). */
export function TLink({ to, onClick, ...rest }: LinkProps & { to: string }) {
  const { navigateWithTransition } = usePageTransition();
  return (
    <Link
      to={to}
      {...rest}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigateWithTransition(to);
      }}
    />
  );
}

/** ">> label" content for `.btn`, with the trailing chevron that slides in on hover. */
export function Chev({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="btn-chev" aria-hidden="true">
        &gt;&gt;
      </span>
      <span className="btn-txt">{children}</span>
      <span className="btn-chev btn-chev--end" aria-hidden="true">
        &gt;&gt;
      </span>
    </>
  );
}
