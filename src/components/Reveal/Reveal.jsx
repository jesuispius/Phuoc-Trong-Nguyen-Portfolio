import { useReveal } from "../../hooks/useReveal";

/* Wraps children in a scroll-reveal container. `delay` (0–4) maps to the
   staggered d1–d4 transition-delay classes. `as` lets callers pick the
   rendered element (div, article, p, …). Extra props pass through. */
export default function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, shown] = useReveal();
  const delayClass = delay > 0 ? ` d${delay}` : "";
  const classes = `reveal${delayClass}${shown ? " in" : ""}${className ? ` ${className}` : ""}`;
  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
