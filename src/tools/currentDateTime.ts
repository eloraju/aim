import { defineTool } from "./types";

const name = "currentDateTime";
export const currentDateTime = defineTool({
  name,
  function: (format: string) => {
    try {
      return {
        error: false,
        content: new Date().toISOString().replace("T", " ").slice(0, 19),
      };
    } catch (e) {
      return { error: true, content: String(e) };
    }
  },
  schema: {
    name: "currentDateTime",
    description: "Returns the current date and time as a formatted string.",
    input_schema: {
      type: "object",
      properties: {
        format: {
          type: "string",
          description: "Date format string.",
        },
      },
      required: [],
    },
  },
});
