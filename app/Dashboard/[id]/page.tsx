import getUserProjects from "@/actions/getUserProjects";
import DashboardClient from "./DashboardClient";

export const revalidate = 0;

const Dashboard = async ({ params }: { params: { id: string } }) => {
  const projects = await getUserProjects(params.id);
  return <DashboardClient projects={projects} id={params.id} />;
};

export default Dashboard;
