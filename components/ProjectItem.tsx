"use client";

import { Project } from "@/types";
import React from "react";
import { BiRightArrow } from "react-icons/bi";

interface ProjectItemProps {
  project: Project;
  onClick: (id: string) => void;
  showApplicants?: boolean;
  onClickParticipants?: (id: string) => void
}

const ProjectItem: React.FC<ProjectItemProps> = ({
  project,
  onClick,
  showApplicants,
  onClickParticipants
}) => {
  const withApplicants = showApplicants && onClickParticipants;
  return (
    <button
      type="button"
      onClick={() => (withApplicants ? onClickParticipants(project.id) : onClick(project.id))}
      aria-label={withApplicants ? `View applicants for ${project.title}` : `Open project ${project.title}`}
      className={`relative w-full text-left flex items-center justify-between bg-blue-100 hover:bg-blue-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700 group rounded-2xl transform-gpu hover:scale-105 transition-all cursor-pointer ${showApplicants ? 'pl-8' : 'p-8'}`}
    >
      <span className="font-semibold text-xl">{project.title}</span>
      <span aria-hidden="true">
        {withApplicants ? (
          <span className="bg-blue-700 relative min-h-[65px] min-w-[64px] flex items-center p-8 rounded-2xl rounded-tl-none rounded-bl-none text-white group-hover:bg-blue-800 transition">View  <br className="md:hidden" />Applicants</span>
        ) : (
          <BiRightArrow
            size={30}
            className="group-hover:transform group-hover:translate-x-4 transition text-slate-600"
          />
        )}
      </span>
    </button>
  );
};
export default ProjectItem;
