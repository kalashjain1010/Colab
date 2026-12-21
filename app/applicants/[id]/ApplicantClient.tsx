'use client'

import Container from "@/components/Container";
import { Applicant, Project } from "@/types";
import React, { useCallback, useContext, useEffect, useState } from "react";
import ApplicantList from "@/components/ApplicantList";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/utils/firebase";
import { toast } from "react-hot-toast";
import { userContext } from "@/app/hooks/useUser";
import getApplicantsById from "@/actions/getApplicantsById";

interface ApplicantClientProps {
  project: Project | null;
}

const ApplicantClient: React.FC<ApplicantClientProps> = ({ project }) => {
  const context = useContext(userContext);
  const user = context?.user;
  const authLoading = context?.loading ?? true;
  const isOwner = !!user && !!project && user.uid === project.user_id;

  const [applicants, setApplicants] = useState<Applicant[] | null>(null);
  const [fetchError, setFetchError] = useState(false);

  const loadApplicants = useCallback(async () => {
    if (!project) return;
    try {
      setApplicants(await getApplicantsById(project.id));
    } catch (error) {
      console.error(error);
      setFetchError(true);
    }
  }, [project]);

  useEffect(() => {
    if (isOwner) loadApplicants();
  }, [isOwner, loadApplicants]);

  const onClickInterested = async (user_id: string) => {
    if (!project) {
      return;
    }

    try {
      const docRef = doc(db, "projects", project.id, "applicants", user_id);
      await updateDoc(docRef, {
        status: "accepted",
      });
      await loadApplicants();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  const message = (text: string) => (
    <Container>
      <div className="flex items-center justify-center w-full h-20 text-neutral-500">
        {text}
      </div>
    </Container>
  );

  if (!project) return message("Project not found");
  if (authLoading) return message("Loading...");
  if (!user) return message("Please log in to view applicants");
  if (!isOwner) return message("Only the project owner can view applicants");
  if (fetchError) return message("Could not load applicants, please try again later");
  if (applicants === null) return message("Loading applicants...");
  if (applicants.length === 0) return message("You have no applicants");

  return (
    <Container>
      <div className="flex items-center justify-center h-screen">
        <div className="min-h-fit w-[80vw] md:w-[60vw] xl:w-[50vw] bg-blue-200 flex flex-col gap-y-3 p-4 md:p-8 xl:p-10 rounded-2xl">
          <h1 className="font-semibold text-3xl">Applicant List</h1>
          <div className="font-semibold text-xl text-neutral-900">
            {project.title}
          </div>
          <div>
            {applicants.map((applicant) => (
              <ApplicantList
                key={applicant.id}
                details={applicant}
                onClickInterested={onClickInterested}
              />
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
};
export default ApplicantClient;
