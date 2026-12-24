import { existsSync } from "node:fs";

export const srcset = (src: string, width: number) => {
  const small = src.replace(/(\.\w+)$/, "-640$1");
  return existsSync(`public${small}`) ? `${small} 640w, ${src} ${width}w` : undefined;
};
