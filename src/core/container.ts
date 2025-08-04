import { GitLabApi } from "../gitlab-api";
import { IssuesService } from "../features/issues";
import { MergeRequestsService } from "../features/merge-requests";
import { ProjectsService } from "../features/projects";

export const container = {
  api: new GitLabApi({}),
};

export const issuesService = new IssuesService(container.api);
export const mergeRequestsService = new MergeRequestsService(container.api);
export const projectsService = new ProjectsService(container.api);