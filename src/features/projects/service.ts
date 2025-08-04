import { GitLabApi } from "../../gitlab-api";
import { ListGroupProjectsSchema } from "../../schemas";

export class ProjectsService {
  constructor(private api: GitLabApi) {}

  async listProjects(params: unknown) {
    const parse = ListGroupProjectsSchema.safeParse(params);
    if (!parse.success) {
      throw new Error("Invalid parameters for listing projects");
    }
    return this.api.listGroupProjects(parse.data);
  }
}