import { useState, useRef, useCallback, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface Product3DViewerProps {
  image: string;
  name: string;
  highlights?: { label: string; value: string }[];
}

const Product3DViewer = ({ image, name, highlights = [] }: Product3DViewerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const autoRotation = useRef(0);
  const rafId = useRef<number>();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  const dragRotateY = useMotionValue(0);
  const springDragY = useSpring(dragRotateY, { stiffness: 100, damping: 15 });

  // Auto-rotate
  useEffect(() => {
    let lastTime = performance.now();
    const speed = isHovered ? 0.04 : 0.02;

    const animate = (time: number) => {
      const dt = time - lastTime;
      lastTime = time;
      if (!isDragging) {
        autoRotation.current += speed * dt * 0.06;
        dragRotateY.set(autoRotation.current);
      }
      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);
    return () => {
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [isDragging, isHovered, dragRotateY]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!containerRef.current || isDragging) return;
      const rect = containerRef.current.getBoundingClientRect();
      mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
      mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    },
    [isDragging, mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }, [mouseX, mouseY]);

  // Drag
  const dragStart = useRef({ x: 0, rot: 0 });
  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      setIsDragging(true);
      dragStart.current = { x: e.clientX, rot: autoRotation.current };
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    },
    []
  );
  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.current.x;
      autoRotation.current = dragStart.current.rot + dx * 0.5;
      dragRotateY.set(autoRotation.current);
    },
    [isDragging, dragRotateY]
  );
  const onPointerUp = useCallback(() => setIsDragging(false), []);

  return (
    <div
      ref={containerRef}
      className="relative flex items-center justify-center overflow-hidden rounded-2xl border border-border bg-card"
      style={{ perspective: "1200px", minHeight: 400 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40 transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(ellipse at 50% 60%, hsl(var(--neon-green) / 0.15) 0%, transparent 70%)",
        }}
      />

      {/* 3D product */}
      <motion.div
        className="relative cursor-grab active:cursor-grabbing select-none"
        style={{
          rotateX,
          rotateY: springDragY,
          transformStyle: "preserve-3d",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
      >
        {/* Shadow */}
        <motion.div
          className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: "70%",
            height: 20,
            background: "hsl(var(--neon-green) / 0.15)",
            filter: "blur(16px)",
            transformStyle: "preserve-3d",
            transform: "translateZ(-40px)",
          }}
        />

        <motion.img
          src={image}
          alt={name}
          className="h-[340px] w-auto max-w-full object-contain drop-shadow-2xl sm:h-[400px]"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}
          draggable={false}
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Floating highlights on hover */}
      {isHovered && highlights.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-center gap-2"
        >
          {highlights.map((h) => (
            <span
              key={h.label}
              className="rounded-full border border-primary/20 bg-card/90 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm"
            >
              {h.label}: <span className="font-bold">{h.value}</span>
            </span>
          ))}
        </motion.div>
      )}

      {/* Drag hint */}
      <span className="absolute bottom-3 right-3 text-[10px] text-muted-foreground/50 select-none">
        arraste para girar
      </span>
    </div>
  );
};

export default Product3DViewer;
