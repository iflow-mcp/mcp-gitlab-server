import { MergeRequestsService } from "./service";
import { GitLabApi } from "../../gitlab-api";
import { formatMergeRequestsResponse } from "../../formatters";

const api = new GitLabApi({});
const service = new MergeRequestsService(api);

export async function handleListMergeRequests(request: any) {
  const mrs = await service.listMergeRequests(request);
  return formatMergeRequestsResponse(mrs);
}