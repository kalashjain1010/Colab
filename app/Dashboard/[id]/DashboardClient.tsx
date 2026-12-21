"use client";

import { Project } from "@/types";
import Container from "@/components/Container";
import React, { useContext, useEffect } from "react";
import { userContext } from "../../hooks/useUser";
import { useRouter } from "next/navigation";
import ProjectItem from "@/components/ProjectItem";

interface DashboardClientProps {
  id: string | null;
  projects?: Project[] | null;
}

const DashboardClient: React.FC<DashboardClientProps> = ({ projects, id }) => {
  const context = useContext(userContext);
  const user = context?.user;
  const loading = context?.loading ?? true;
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
    } else if (user.uid !== id) {
      router.replace(`/Dashboard/${user.uid}`);
    }
  }, [loading, user, id, router]);

  const onClickParticipants = (id: string) => {
    router.push(`/applicants/${id}`)
  };

  if (loading || !user || user.uid !== id) {
    return (
      <Container>
        <div className="flex items-center justify-center w-full h-20 text-neutral-500">
          Loading...
        </div>
      </Container>
    );
  }

  return (
    <Container>
      <div className="md:px-24 lg:px-40 xl:px-64 mt-8 px-10 flex flex-col gap-y-6">
        {(!projects || projects.length === 0) && (
          <div className="text-neutral-500 flex justify-center items-start w-full">
            You have not created any projects
          </div>
        )}
        {projects && projects.length !== 0 &&
          projects.map((project) => (
            <ProjectItem
              key={project.id}
              project={project}
              onClick={onClickParticipants}
              showApplicants
              onClickParticipants={onClickParticipants}
            />
          ))}
      </div>
    </Container>
  );
};
export default DashboardClient;
