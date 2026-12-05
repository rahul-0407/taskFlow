import type { Request, Response } from "express";
import type {
  ApiSuccess,
  SuggestTaskInput,
  SuggestTaskSuggestion,
} from "@taskflow/shared";
import { suggestTaskWithGemini } from "./ai.service";

export async function suggestTaskController(
  _req: Request,
  res: Response<ApiSuccess<SuggestTaskSuggestion>>
) {
  const { input } = res.locals.validatedBody as SuggestTaskInput;
  const suggestion = await suggestTaskWithGemini(input);
  res.status(200).json({ data: suggestion });
}
