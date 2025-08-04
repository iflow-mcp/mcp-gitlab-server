import { EventsService } from "./service";
import { GitLabApi } from "../../gitlab-api";
import { formatEventsResponse } from "../../formatters";

const api = new GitLabApi({});
const service = new EventsService(api);

export async function handleGetProjectEvents(request: any) {
  const events = await service.getProjectEvents(request);
  return formatEventsResponse(events);
}