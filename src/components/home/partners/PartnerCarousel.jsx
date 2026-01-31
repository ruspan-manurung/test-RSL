import { useEffect, useRef, useState } from "react";
import { PARTNER_FOUNDATIONS } from "../../../data/partners";

export default function PartnerCarousel() {
  const containerRef = useRef(null);

  // ----- drag state -----
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  // ----- autoplay -----
  const [paused, setPaused] = useState(false);

  const CARD_WIDTH = 260; // card + gap

  /* -----------------------------
     BUTTON SCROLL
  ------------------------------ */
  const scrollByCard = (dir) => {
    if (!containerRef.current) return;

    containerRef.current.scrollBy({
      left: dir === "left" ? -CARD_WIDTH : CARD_WIDTH,
      behavior: "smooth",
    });
  };

  /* -----------------------------
     DRAG HANDLERS
  ------------------------------ */
  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX;
    scrollStart.current = containerRef.current.scrollLeft;
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.pageX - startX.current;
    containerRef.current.scrollLeft = scrollStart.current - dx;
  };

  const stopDragging = () => {
    isDragging.current = false;
  };

  /* -----------------------------
     AUTO PLAY
  ------------------------------ */
  useEffect(() => {
    if (paused) return;

    const id = setInterval(() => {
      if (!containerRef.current) return;

      containerRef.current.scrollBy({
        left: CARD_WIDTH,
        behavior: "smooth",
      });
    }, 3000);

    return () => clearInterval(id);
  }, [paused]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Partner Foundations</h2>

      <div className="flex items-center gap-4">
        {/* LEFT BUTTON */}
        <button
          onClick={() => scrollByCard("left")}
          className="shrink-0 text-xl"
        >
          ←
        </button>

        {/* SCROLL AREA */}
        <div
          ref={containerRef}
          className="
            flex gap-6
            overflow-x-auto
            scroll-smooth
            snap-x snap-mandatory
            cursor-grab
          "
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={stopDragging}
          onMouseLeave={stopDragging}
          onMouseEnter={() => setPaused(true)}
          onMouseOut={() => setPaused(false)}
        >
          {PARTNER_FOUNDATIONS.map((partner) => (
            <div
              key={partner.id}
              className="
                snap-start
                min-w-[240px] max-w-[240px]
                bg-gray-100 rounded-lg p-4
                select-none
              "
            >
              <div className="h-32 bg-gray-300 rounded mb-3" />
              <p className="text-sm text-gray-700">{partner.description}</p>
              <p className="font-semibold mt-3 text-sm">{partner.name} →</p>
            </div>
          ))}
        </div>

        {/* RIGHT BUTTON */}
        <button
          onClick={() => scrollByCard("right")}
          className="shrink-0 text-xl"
        >
          →
        </button>
      </div>
    </div>
  );
}
