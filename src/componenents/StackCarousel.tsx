import { useEffect, useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from "react-icons/fi";
import { coreStack } from "../utils/coreStack";

function scrollOne(track: HTMLUListElement, direction: number) {
  const first = track.children[0] as HTMLElement;
  const second = track.children[1] as HTMLElement;
  const step = second.offsetLeft - first.offsetLeft;
  const end = track.scrollWidth - track.clientWidth;
  const atEdge = direction > 0 ? track.scrollLeft >= end - 1 : track.scrollLeft <= 1;
  if (atEdge) {
    track.scrollTo({ left: direction > 0 ? 0 : end, behavior: "instant" });
    return;
  }
  const nextIndex = Math.round(track.scrollLeft / step) + direction;
  track.scrollTo({ left: Math.min(end, Math.max(0, nextIndex * step)) });
}

export default function StackCarousel() {
  const track = useRef<HTMLUListElement>(null);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(element);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => { if (preference.matches) setPlaying(false); };
    preference.addEventListener("change", onChange);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", onChange);
    };
  }, []);

  useEffect(() => {
    if (!playing || hovered || !visible) return;
    const timer = window.setInterval(() => {
      if (track.current && !document.hidden) scrollOne(track.current, 1);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [playing, hovered, visible]);

  function browse(direction: number) {
    setPlaying(false);
    if (track.current) scrollOne(track.current, direction);
  }

  return (
    <section className="stack-strip" aria-labelledby="core-stack-title" aria-roledescription="carousel">
      <div className="shell stack-inner" onPointerEnter={e => setHovered(e.pointerType === "mouse")}
        onPointerLeave={() => setHovered(false)}>
        <div className="stack-heading">
          <h2 id="core-stack-title" className="eyebrow"><span className="rule"/>Core stack</h2>
          <div className="stack-controls">
            <button type="button" aria-controls="stack-track" aria-label={playing ? "Pause carousel" : "Play carousel"}
              onClick={() => setPlaying(!playing)}>{playing ? <FiPause/> : <FiPlay/>}</button>
            <button type="button" aria-controls="stack-track" aria-label="Previous technology" onClick={() => browse(-1)}><FiChevronLeft/></button>
            <button type="button" aria-controls="stack-track" aria-label="Next technology" onClick={() => browse(1)}><FiChevronRight/></button>
          </div>
        </div>
        <ul id="stack-track" className="stack-track" ref={track} tabIndex={0} aria-label="Core technologies"
          onFocus={() => setPlaying(false)} onPointerDown={() => setPlaying(false)}
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              browse(event.key === "ArrowRight" ? 1 : -1);
            }
          }}>
          {coreStack.map(({ name, Icon }) => (
            <li key={name}><Icon aria-hidden="true"/><span>{name}</span></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
