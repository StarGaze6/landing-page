import { Button } from "@/common/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React from "react";

function OurProjects() {
  return (
    <section>
      <div className="flex justify-between">
        <h2 className="font-inter font-extrabold text-3xl text-[#574634]">Our Projects</h2>
        <div className="flex gap-2">
            <Button variant={"outline"} size={"icon"}><ChevronLeft className="size-6" /></Button>
            <Button variant={"outline"} size={"icon"}><ChevronRight className="size-6" /></Button>
        </div>
      </div>
    </section>
  );
}

export default OurProjects;
