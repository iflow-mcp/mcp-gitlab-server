import { GitLabApi } from "../../gitlab-api";
import { ListIssuesSchema } from "../../schemas";

export class IssuesService {
  constructor(private api: GitLabApi) {}

  async listIssues(params: unknown) {
    const parse = ListIssuesSchema.safeParse(params);
    if (!parse.success) {
      throw new Error("Invalid parameters for listing issues");
    }
    return this.api.listIssues(parse.data);
  }
}