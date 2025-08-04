import { ProjectsService } from "./service";
import { GitLabApi } from "../../gitlab-api";

const api = new GitLabApi({});
const service = new ProjectsService(api);

export async function handleListProjects(request: any) {
  const projects = await service.listProjects(request);
  return projects;
}