import { MembersService } from "./service";
import { GitLabApi } from "../../gitlab-api";
import { formatMembersResponse } from "../../formatters";

const api = new GitLabApi({});
const service = new MembersService(api);

export async function handleListProjectMembers(request: any) {
  const members = await service.listProjectMembers(request);
  return formatMembersResponse(members);
}