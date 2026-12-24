import * as en from "./en";
import * as id from "./id";
import type { Lang } from "./routes";
import type { SiteText } from "./types";

export const text: Record<Lang, SiteText> = { id, en };
