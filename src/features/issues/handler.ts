import { IssuesService } from "./service";
import { GitLabApi } from "../../gitlab-api";
import { formatIssuesResponse } from "../../formatters";

const api = new GitLabApi({});
const service = new IssuesService(api);

export async function handleListIssues(request: any) {
  const issues = await service.listIssues(request);
  return formatIssuesResponse(issues);
}