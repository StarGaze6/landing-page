"use client";

import type { TeamMember } from "@/common/types/TeamTypes";
import { useState } from "react";
import TeamMemberCard from "../ui/TeamMemberCard";
import TeamMemberModal from "../ui/TeamMemberModal";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "DENISH MAHARJAN",
    role: "DIRECTOR",
    quote: "I always keep my client idea first rather than my own design.",
    image: null,
    workedAs: [
      "DESIGN & SITE SUPERVISOR",
      "DESIGN DEVELOPER",
      "FURNITURE DESIGNER & FABRICATOR",
      "RESIDENCE DESIGNER AND CONSTRUCTOR",
    ],
    sections: [
      {
        title: "DESIGN & SITE SUPERVISON",
        items: [
          "75+ BRANCHS CONSTRUCTION OF SIDDHARTHA BANK.",
          "25+ BRANCH CONSTRUCTION KUMARI BANK.",
          "BRANCH CONSTRUCTION OF NABIL BANK.",
          "BRANCH CONSTRUCTION OF SANIMA BANK.",
          "CONSTRUCTION OF SIDDHARTHA CAPITAL.",
          "CONSTRUCTION OF SIDDHARTHA INSURANCE.",
          "AJOD INSURANCE.",
          "SALES BERRY",
        ],
      },
      {
        title: "DESIGN DEVELOPMENT",
        items: [
          "RESIDENT PROJECT AT THAIBO",
          "RAGE MOBILE COROPORATE OFFICE AT CTC MALL",
          "LIBRARY OF LA SCHOOL",
          "BRANCH CONSTRUCTION OF SANIMA BANK.",
          "CONSTRUCTION OF SIDDHARTHA CAPITAL.",
          "CONSTRUCTION OF SIDDHARTHA INSURANCE.",
          "AJOD INSURANCE.",
        ],
      },
    ],
  },
  {
    id: 2,
    name: "RASHMI MAHARJAN",
    role: "MARKETING",
    quote: "I always keep my client idea first rather than my own design.",
    image: null,
    workedAs: [
      "MARKETING STRATEGIST",
      "BRAND DEVELOPER",
      "CLIENT RELATIONS",
    ],
    sections: [
      {
        title: "MARKETING CAMPAIGNS",
        items: [
          "SIDDHARTHA BANK BRAND REFRESH",
          "INTERIOR DESIGN EXPO 2023",
          "SOCIAL MEDIA STRATEGY",
          "CLIENT OUTREACH PROGRAM",
        ],
      },
      {
        title: "CLIENT PROJECTS",
        items: [
          "RESIDENTIAL MARKETING PACKAGES",
          "COMMERCIAL SPACE BRANDING",
          "ONLINE PORTFOLIO MANAGEMENT",
          "DIGITAL ADVERTISING CAMPAIGNS",
        ],
      },
    ],
  },
  {
    id: 3,
    name: "ANIL SHRESTHA",
    role: "LEAD DESIGNER",
    quote: "Design is not just what it looks like — design is how it works.",
    image: null,
    workedAs: [
      "INTERIOR DESIGNER",
      "3D VISUALIZATION ARTIST",
      "PROJECT MANAGER",
    ],
    sections: [
      {
        title: "RESIDENTIAL PROJECTS",
        items: [
          "LUXURY APARTMENT DESIGN - LALITPUR",
          "MODERN VILLA CONSTRUCTION",
          "TRADITIONAL NEWARI HOME RENOVATION",
          "PENTHOUSE INTERIOR DESIGN",
        ],
      },
      {
        title: "COMMERCIAL PROJECTS",
        items: [
          "HOTEL LOBBY REDESIGN",
          "RESTAURANT INTERIOR - THAMEL",
          "CORPORATE OFFICE SPACES",
          "RETAIL STORE LAYOUTS",
        ],
      },
    ],
  },
];

export default function TeamMembers() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    const safeStart = Math.min(currentIndex, teamMembers.length - 1);

  const canPrev = safeStart > 0;
  const canNext = safeStart + 1 < teamMembers.length;

  const prev = (): void =>
    setCurrentIndex((i) => (i - 1 + teamMembers.length) % teamMembers.length);
  const next = (): void =>
    setCurrentIndex((i) => (i + 1) % teamMembers.length);

  return (
    <section className="py-10 lg:py-14 font-poppins">
      {/* Header Row */}
      <div className="flex items-center justify-between mb-6 lg:mb-8">
          <h2 className="m-0 font-inter text-2xl md:text-[32px] font-extrabold text-primary tracking-tight uppercase">
            Team Members
          </h2>

          {/* Navigation Arrows */}
          <div className="flex gap-2">
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={prev}
              disabled={!canPrev}
            >
              <ChevronLeft size={24} />
            </Button>
            <Button
              variant={"outline"}
              size={"icon"}
              onClick={next}
              disabled={!canNext}
            >
              <ChevronRight className="p-0" size={24} />
            </Button>
          </div>
        </div>

      {/* Card */}
      <TeamMemberCard
        key={teamMembers[currentIndex].id}
        member={teamMembers[currentIndex]}
        onViewProfile={setSelectedMember}
      />

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-4">
        {teamMembers.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2 rounded-full border-0 cursor-pointer transition-all duration-300 ${
              i === currentIndex ? "w-6 bg-[#c49a4a]" : "w-2 bg-[#d9cfc5]"
            }`}
          />
        ))}
      </div>

      {/* Modal */}
      <TeamMemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
}