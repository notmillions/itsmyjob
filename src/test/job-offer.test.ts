import { describe, expect, it } from "vitest";

import { jobOfferSchema } from "../lib/validations/job-offer";

describe("jobOfferSchema", () => {
  it("accepts a valid offer payload", () => {
    const payload = {
      company: "OpenAI",
      title: "Product Engineer",
      location: "Paris",
      description:
        "Lead product engineering loops across matching, application automation and coaching surfaces.",
      sourceUrl: "https://example.com/jobs/1"
    };

    expect(jobOfferSchema.parse(payload).company).toBe("OpenAI");
  });
});
