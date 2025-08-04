import { GitLabApi } from "../../gitlab-api";
import { ListMergeRequestsSchema } from "../../schemas";

export class MergeRequestsService {
  constructor(private api: GitLabApi) {}

  async listMergeRequests(params: unknown) {
    const parse = ListMergeRequestsSchema.safeParse(params);
    if (!parse.success) {
      throw new Error("Invalid parameters for listing merge requests");
    }
    return this.api.listMergeRequests(parse.data);
  }
}