import { tutorialSections, type TutorialSection } from "@/data/tutorial";
import { tutorialSectionsEn } from "@/data/tutorial-en";

export type TutorialLanguage = "zh" | "en";

export const LANGUAGE_STORAGE_KEY = "agent-xiaohuangshu-language-v1";

export type ContentItem = TutorialSection & {
  modifiedAt: string;
  isCustom: boolean;
};

export type Draft = Pick<ContentItem, "part" | "number" | "title" | "kind" | "markdown">;

export const initialContent: ContentItem[] = tutorialSections.map((section) => ({
  ...section,
  modifiedAt: "基础版本 · V0.4.2 (2027-01-01)",
  isCustom: false,
}));

export const initialContentEn: ContentItem[] = tutorialSectionsEn.map((section) => ({
  ...section,
  modifiedAt: "Base Edition · V0.4.2 (2027-01-01)",
  isCustom: false,
}));

export const partOrder = Array.from(new Set(initialContent.map((item) => item.part)));

export const getPartOrder = (items: ContentItem[]) => Array.from(new Set(items.map((item) => item.part)));

export const makeDraft = (): Draft => ({
  part: "我的实践笔记",
  number: "自定义",
  title: "",
  kind: "supplement",
  markdown: "# 新的实践笔记\n\n从这里开始记录你的方法、案例或补充说明。",
});

export const copyInitialContent = (lang: TutorialLanguage = "zh") =>
  (lang === "en" ? initialContentEn : initialContent).map((item) => ({ ...item }));

export const mergePrivateOverrides = (overrides: ContentItem[]) => {
  const overrideById = new Map(overrides.map((item) => [item.id, item]));
  const publicItems = copyInitialContent("zh").map((item) => overrideById.get(item.id) ?? item);
  const customItems = overrides.filter((item) => !initialContent.some((source) => source.id === item.id));
  return [...publicItems, ...customItems];
};

export const excerpt = (markdown: string, lang: TutorialLanguage = "zh") => {
  const paragraph = markdown
    .split("\n")
    .map((line) => line.replace(/^\s*(>|#|-|\d+\.)\s*/, "").replace(/[*\`|]/g, "").trim())
    .find((line) => line.length > 24 && !line.startsWith("---"));
  if (paragraph) return `${paragraph.slice(0, 82)}${paragraph.length > 82 ? "…" : ""}`;
  return lang === "en" ? "Read this chapter" : "阅读本节教程正文";
};

export const displayNumber = (item: ContentItem) => {
  if (item.number.startsWith("附") || item.number.startsWith("App")) return item.number;
  if (item.number === "结语" || item.number === "自定义" || item.number === "End" || item.number === "Custom") {
    return item.number;
  }
  return item.number.padStart(2, "0");
};
