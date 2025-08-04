import { GitLabApi } from "../../gitlab-api";
import { ListProjectMembersSchema } from "../../schemas";

export class MembersService {
  constructor(private api: GitLabApi) {}

  async listProjectMembers(params: unknown) {
    const parse = ListProjectMembersSchema.safeParse(params);
    if (!parse.success) {
      throw new Error("Invalid parameters for listing project members");
    }
    return this.api.listProjectMembers(parse.data);
  }
}