"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Rotate3D } from "lucide-react";

const forms = ["Trefoil", "Figure eight", "Wave"];

export function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [form, setForm] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    let cancelled = false;
    let cleanup: (() => void) | undefined;
    setReady(false);
    import("./sculptureScene").then(({createScene}) => {
      if (cancelled || !el.getContext("webgl2", {alpha:true, antialias:true})) return;
      const scene = createScene(el, form);
      setReady(true);
      let x = 0, y = 0, lastX = 0, lastY = 0, frame = 0;
      function draw() {
        if (!frame) frame = requestAnimationFrame(() => {
          frame = 0;
          scene.render(x,y);
        });
      }
      function down(e: PointerEvent) {
        if (!e.isPrimary || e.button !== 0) return;
        el.setPointerCapture(e.pointerId);
        lastX = e.clientX;
        lastY = e.clientY;
      }
      function move(e: PointerEvent) {
        if (!el.hasPointerCapture(e.pointerId)) return;
        x += (e.clientX-lastX)*.009;
        y += (e.clientY-lastY)*.009;
        lastX = e.clientX;
        lastY = e.clientY;
        draw();
      }
      function key(e: KeyboardEvent) {
        if (e.key === "Home") x = y = 0;
        else if (e.key === "ArrowLeft") x -= .2;
        else if (e.key === "ArrowRight") x += .2;
        else if (e.key === "ArrowUp") y -= .2;
        else if (e.key === "ArrowDown") y += .2;
        else return;
        e.preventDefault();
        draw();
      }
      el.addEventListener("pointerdown",down);
      el.addEventListener("pointermove",move);
      el.addEventListener("keydown",key);
      cleanup = () => {
        cancelAnimationFrame(frame);
        el.removeEventListener("pointerdown",down);
        el.removeEventListener("pointermove",move);
        el.removeEventListener("keydown",key);
        scene.dispose();
      };
    }).catch(() => setReady(false));
    return () => { cancelled = true; cleanup?.(); };
  }, [form]);

  return (
    <figure className="sculpture">
      <div className="sculpture-stage" style={{backgroundImage: ready ? undefined : `url(/form-${form}.webp)`}}>
        <canvas key={form} ref={canvas} tabIndex={ready ? 0 : -1}
          aria-label={ready ? `${forms[form]} sculpture. Drag or use arrow keys to rotate. Home resets.` : forms[form]} />
      </div>
      <figcaption>
        <button aria-label="Previous sculpture" onClick={() => setForm((form+forms.length-1)%forms.length)}><ArrowLeft size={16}/></button>
        <span aria-live="polite" className="sr-only">{forms[form]}</span>
        <span className="inline-flex items-center gap-2"><Rotate3D size={16} />{ready ? "Drag to rotate" : forms[form]}</span>
        <button aria-label="Next sculpture" onClick={() => setForm((form+1)%forms.length)}><ArrowRight size={16}/></button>
      </figcaption>
    </figure>
  );
}
