import { addToDate } from "./addToDate";
import { currentDateTime } from "./currentDateTime";
import { type Tool, type ToolResult } from "./types";

export const TOOLS = { addToDate, currentDateTime } satisfies Record<
  string,
  Tool<any, any>
>;

export function getToolSchemas() {
  return Object.values(TOOLS).map((t) => t.schema);
}

export async function callTool(
  toolName: string,
  inputs: unknown,
): Promise<ToolResult<unknown>> {
  //@ts-ignore - we'll check that the thing exists so no need to suffer the red squiglies
  const tool: Tool | undefined = TOOLS[toolName];

  if (!tool) {
    return {
      error: true,
      content: `NoSuchToolError: Tool "${toolName}" doesn't exist`,
    };
  }

  const required = tool.schema.input_schema.required ?? [];

  if (required.length > 0 && !inputs) {
    return {
      error: true,
      content: `ToolInputMissingError: Expected non-empty inputs but received none`,
    };
  }

  if (typeof inputs !== "object" || inputs === null || Array.isArray(inputs)) {
    const inputsType =
      inputs === null
        ? "null"
        : Array.isArray(inputs)
          ? "array"
          : typeof inputs;
    return {
      error: true,
      content: `InvalidToolInputsError: Expected "inputs" to be of type "Record<string, unknown>" but received "${inputsType}`,
    };
  }

  const safeInputs = inputs as Record<string, unknown>;

  const misingRequired = required.filter((key) => !(key in safeInputs));
  if (misingRequired.length > 0) {
    return {
      error: true,
      content: `InvalidToolsafeInputsError: All required arguments were not provided. Missing: ${misingRequired.map((key) => `"${key}"`).join(",")}`,
    };
  }

  const argumentProps = tool.schema.input_schema.properties! as Record<
    string,
    { type: string }
  >;
  const argErrors = Object.entries(safeInputs).reduce(
    (errors, [argName, argVal]) => {
      const foundArg = argumentProps[argName];
      if (!foundArg) {
        errors.push(`Unknown argument "${argName}"`);
      } else if (typeof argVal !== foundArg.type) {
        errors.push(
          `Argument "${argName}" is of type "${typeof argVal}", but type "${foundArg.type}" was expected`,
        );
      }
      return errors;
    },
    [] as string[],
  );

  if (argErrors.length > 0) {
    return {
      error: true,
      content: `ToolsafeInputsValidationError: Encountered following validations errors:\n${argErrors.join("\n")}`,
    };
  }

  return tool.function(safeInputs);
}
//   tell me, good sir. what day it will be in three fortnighst, four hours from now?
