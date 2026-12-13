"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Generative "signal network" backdrop: animated nodes drifting and
 * connecting with lines when in range, rendered on canvas and driven by
 * GSAP's ticker. Stands in for a background video without depending on
 * any external footage or streaming service.
 */
export default function NetworkCanvas({ flipped = false, dense = false, interactive = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    // Cursor state (hero only): nodes are drawn toward the pointer and linked to it,
    // a click sends a ripple that pushes them outward.
    const pointer = { x: -9999, y: -9999, active: false };
    const ripples = [];
    const POINTER_DIST = 170;
    const LINK_DIST = 150;
    const COUNT_DIVISOR = dense ? 9000 : 14000;

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.max(24, Math.floor((width * height) / COUNT_DIVISOR));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: Math.random() * 1.4 + 0.6,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (interactive && pointer.active) {
          const dx = pointer.x - n.x;
          const dy = pointer.y - n.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < POINTER_DIST && d > 1) {
            const pull = (1 - d / POINTER_DIST) * 0.06;
            n.x += dx * pull;
            n.y += dy * pull;
          }
        }
        for (let r = ripples.length - 1; r >= 0; r--) {
          const rp = ripples[r];
          const dx = n.x - rp.x;
          const dy = n.y - rp.y;
          const d = Math.sqrt(dx * dx + dy * dy) || 1;
          if (Math.abs(d - rp.radius) < 40) {
            n.x += (dx / d) * 2.2;
            n.y += (dy / d) * 2.2;
          }
        }
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      for (let r = ripples.length - 1; r >= 0; r--) {
        ripples[r].radius += 7;
        if (ripples[r].radius > Math.max(width, height)) ripples.splice(r, 1);
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.35;
            ctx.strokeStyle = `rgba(137, 170, 204, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (interactive && pointer.active) {
        for (const n of nodes) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < POINTER_DIST) {
            ctx.strokeStyle = `rgba(78, 133, 191, ${(1 - d / POINTER_DIST) * 0.7})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }
      for (const rp of ripples) {
        ctx.strokeStyle = `rgba(137, 170, 204, ${Math.max(0, 0.35 - rp.radius / 2400)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(230, 233, 238, 0.65)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // The hero text sits above the canvas, so listen on the window and map to canvas space.
    function toCanvas(e) {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = pointer.y >= 0 && pointer.y <= rect.height;
    }
    function onClick(e) {
      toCanvas(e);
      if (pointer.active) ripples.push({ x: pointer.x, y: pointer.y, radius: 0 });
    }
    function onLeave() {
      pointer.active = false;
    }
    const canInteract = interactive && !reduceMotion && window.matchMedia("(pointer: fine)").matches;
    if (canInteract) {
      window.addEventListener("pointermove", toCanvas);
      window.addEventListener("pointerdown", onClick);
      document.addEventListener("pointerleave", onLeave);
    }
    const stopInput = () => {
      window.removeEventListener("pointermove", toCanvas);
      window.removeEventListener("pointerdown", onClick);
      document.removeEventListener("pointerleave", onLeave);
    };

    resize();
    window.addEventListener("resize", resize);

    if (reduceMotion) {
      draw();
      return () => {
        window.removeEventListener("resize", resize);
        stopInput();
      };
    }

    gsap.ticker.add(draw);
    return () => {
      gsap.ticker.remove(draw);
      window.removeEventListener("resize", resize);
      stopInput();
    };
  }, [dense, interactive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={flipped ? { transform: "scaleY(-1)" } : undefined}
    />
  );
}
