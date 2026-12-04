import path from "node:path";

// 파일 경로를 FSD 단위로 쪼갠다. 상대 경로 · 컴포넌트 폴더 규칙이 같이 쓴다.
// unit: 상대 경로가 머물 범위(슬라이스 · shared 세그먼트 · app). moduleDepth: unit 아래 모듈 폴더까지의 깊이
const SLICED = ["pages", "widgets", "features", "entities"];

export const srcParts = (context, file) => {
  const rel = path.relative(context.cwd, file).split(path.sep);
  return rel[0] === "src" ? rel : null;
};

export const fsdUnit = (parts) => {
  const layer = parts[1];
  if (SLICED.includes(layer) && parts.length > 3)
    return { unit: parts.slice(0, 3), segment: parts[3], moduleDepth: 2 };
  if (layer === "shared" && parts.length > 3)
    return { unit: parts.slice(0, 3), segment: parts[2], moduleDepth: 1 };
  if (layer === "app" && parts.length > 2)
    return { unit: parts.slice(0, 2), segment: null, moduleDepth: 1 };
  return null;
};

export const startsWith = (parts, prefix) =>
  prefix.every((part, i) => parts[i] === part);
