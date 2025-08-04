import { GitLabApi } from "../../gitlab-api";
import { GetProjectEventsSchema } from "../../schemas";

export class EventsService {
  constructor(private api: GitLabApi) {}

  async getProjectEvents(params: unknown) {
    const parse = GetProjectEventsSchema.safeParse(params);
    if (!parse.success) {
      throw new Error("Invalid parameters for getting project events");
    }
    return this.api.getProjectEvents(parse.data);
  }
}