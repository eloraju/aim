import { defineTool } from "./types";

const name = "addToDate";
export const addToDate = defineTool({
  name,
  function: ({
    start,
    secondsToAdd,
  }: {
    start: string;
    secondsToAdd: number;
  }) => {
    try {
      return {
        error: false,
        content: new Date(new Date(start).getTime() + secondsToAdd * 1000)
          .toISOString()
          .replace("T", " ")
          .slice(0, 19),
      };
    } catch (e) {
      return { error: true, content: (e as Error).message };
    }
  },
  schema: {
    name,
    description:
      "Adds a number of seconds to a datetime and returns the result as a formatted string.",
    input_schema: {
      type: "object",
      properties: {
        start: {
          type: "string",
          description: "The starting datetime as an ISO string.",
        },
        secondsToAdd: {
          type: "number",
          description: "Number of seconds to add (may be negative).",
        },
        format: {
          type: "string",
          description: "Output format string.",
        },
      },
      required: ["start", "secondsToAdd"],
    },
  },
});
