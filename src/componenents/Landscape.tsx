import { useEffect, useRef } from "react";
import { FiMove } from "react-icons/fi";

// Sample a ridgeline on a regular mesh, then paint the faces back to front.
function elevation(x: number, y: number) {
  const ridge = .16 * Math.sin(3.6*x + .6) + .23*x;
  const peak = (cx: number, cy: number, w: number, d: number, h: number) =>
    h * Math.exp(-((x-cx)**2/w + (y-cy-ridge)**2/d));
  const shape = peak(-.36,.06,.12,.12,.53) + peak(.24,-.06,.09,.075,.96) + peak(.63,.07,.09,.11,.43) + peak(-.7,.06,.055,.055,.26);
  const ripple = .064*Math.sin(12*x+8*y+.85*Math.sin(8*y)) + .046*Math.cos(19*y-6*x) + .027*Math.sin(31*x+16*y);
  return shape*(1+ripple*1.9) + .013*(1+Math.cos(5*x-6*y));
}

export default function Landscape() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angle = useRef(-.32);
  const previousX = useRef<number | null>(null);
  const repaint = useRef<() => void>(() => {});
  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const size = 60;
    const grid = Array.from({length: size+1}, (_, j) => Array.from({length: size+1}, (_, i) => {
      const x = i/size*2-1, y = j/size*2-1;
      return { x, y, z: elevation(x,y) };
    }));
    let frame = 0;
    function draw() {
      if (!el || !ctx) return;
      const w = el.clientWidth, h = el.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (!w || !h) return;
      el.width = Math.round(w*dpr); el.height = Math.round(h*dpr);
      ctx.scale(dpr,dpr);
      const scale = Math.min(w*.38,h*.64), c = Math.cos(angle.current), s = Math.sin(angle.current);
      const points = grid.map(row => row.map(({x,y,z}) => {
        const depth = x*s+y*c;
        return {x:w*.5+(x*c-y*s)*scale, y:h*.68+(depth*.37-z*.88)*scale, depth, z};
      }));
      const faces = [];
      for (let j=0; j<size; j++) for (let i=0; i<size; i++) {
        const a=points[j][i], b=points[j][i+1], c=points[j+1][i+1], d=points[j+1][i];
        faces.push({a,b,c,d,depth:a.depth+c.depth});
      }
      faces.sort((a,b) => a.depth-b.depth);
      ctx.lineWidth=.67; ctx.lineJoin="round";
      for (const {a,b,c,d} of faces) {
        const t=Math.min(1,(a.z+c.z)*.56);
        ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.lineTo(c.x,c.y); ctx.lineTo(d.x,d.y); ctx.closePath();
        ctx.fillStyle=`rgb(${8+45*t},${31+51*t},${26+13*t})`;
        ctx.fill();
        ctx.strokeStyle=`rgba(${65+161*t},${138+108*t},${100+37*t},${.62+.36*t})`;
        ctx.stroke();
      }
    }
    const queueDraw = () => { cancelAnimationFrame(frame); frame=requestAnimationFrame(draw); };
    repaint.current = queueDraw;
    const observer = new ResizeObserver(queueDraw);
    observer.observe(el);
    return () => {observer.disconnect(); cancelAnimationFrame(frame);};
  }, []);
  return <figure className="landscape">
    <figcaption><span className="signal" aria-hidden="true"><i/><i/><i/><i/></span> SYSTEM LANDSCAPE</figcaption>
    <canvas ref={canvas} tabIndex={0} aria-label="Interactive wireframe terrain. Drag or use left and right arrow keys to rotate."
      onPointerDown={e => {previousX.current=e.clientX; e.currentTarget.setPointerCapture(e.pointerId);}}
      onLostPointerCapture={() => {previousX.current=null;}}
      onPointerMove={e => {if(previousX.current !== null){angle.current+=(e.clientX-previousX.current)*.009; previousX.current=e.clientX; repaint.current();}}}
      onKeyDown={e => {if(e.key === "ArrowLeft" || e.key === "ArrowRight"){e.preventDefault(); angle.current += e.key === "ArrowLeft" ? -.12 : .12; repaint.current();}}}/>
    <span className="land-hint"><FiMove/> Drag to rotate</span>
    <i className="corner tl"/><i className="corner tr"/><i className="corner bl"/><i className="corner br"/>
  </figure>;
}