"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Button } from "../ui/button";
import ProjectCard from "../ui/ProjectCard";
import useResponsive from "@/common/hooks/useCardPerView";
import { projects } from "@/common/constants/projects";

export default function OurProjects() {
  const { cardsPerView, step } = useResponsive();
  const [startIndex, setStartIndex] = useState(0);

  const maxStart = Math.max(0, projects.length - cardsPerView);
  const safeStart = Math.min(startIndex, maxStart);

  const canPrev = safeStart > 0;
  const canNext = safeStart + cardsPerView < projects.length;

  const handlePrev = () =>
    canPrev && setStartIndex((i) => Math.max(0, i - step));
  const handleNext = () =>
    canNext && setStartIndex((i) => Math.min(maxStart, i + step));

  const visible = projects.slice(safeStart, safeStart + cardsPerView);
  const dotCount = Math.ceil((projects.length - cardsPerView) / step) + 1;
  const activeDot = Math.round(safeStart / step);

  return (
    <>
      <section className="py-10 lg:py-14 font-poppins">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 lg:mb-8">
          <h2 className="m-0 font-inter text-[32px] font-extrabold text-primary tracking-tight uppercase">
            Our Projects
          </h2>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={handlePrev}
              disabled={!canPrev}
              aria-label="Previous projects"
            >
              <ChevronLeft size={24} />
            </Button>
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={handleNext}
              disabled={!canNext}
              aria-label="Next projects"
            >
              <ChevronRight className="p-0" size={24} />
            </Button>
          </div>
        </div>

        {/* Cards */}
        <div className="flex gap-5 justify-center">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {Array.from({ length: dotCount }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to page ${i + 1}`}
              aria-current={activeDot === i ? "true" : undefined}
              onClick={() => setStartIndex(Math.min(i * step, maxStart))}
              className={`h-2 rounded-full border-none cursor-pointer p-0 transition-all duration-300 ${
                activeDot === i ? "w-6 bg-secondary-1" : "w-2 bg-secondary-2"
              }`}
            />
          ))}
        </div>
      </section>
    </>
  );
}
