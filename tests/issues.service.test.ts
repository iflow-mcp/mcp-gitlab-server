import { IssuesService } from "../src/features/issues";
import { GitLabApi } from "../src/gitlab-api";

describe("IssuesService", () => {
  const mockApi = {
    listIssues: vi.fn().mockResolvedValue([ { id: 1, title: "Issue" } ])
  } as unknown as GitLabApi;

  it("should validate input and return issues", async () => {
    const service = new IssuesService(mockApi);
    const result = await service.listIssues({ project_id: "123" });
    expect(result).toEqual([{ id: 1, title: "Issue" }]);
  });

  it("should throw on invalid input", async () => {
    const service = new IssuesService(mockApi);
    await expect(service.listIssues({})).rejects.toThrow("Invalid parameters");
  });
});