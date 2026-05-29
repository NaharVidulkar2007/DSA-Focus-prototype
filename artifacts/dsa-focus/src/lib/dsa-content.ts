export type Topic = {
  id: string;
  file: string;
  title: string;
  number: number;
};

const RAW_ASSIGN_BASE =
  "https://raw.githubusercontent.com/kunal-kushwaha/DSA-Bootcamp-Java/main/assignments";
const LECTURE_HTML_BASE =
  "https://github.com/kunal-kushwaha/DSA-Bootcamp-Java/tree/main/lectures";

export const SYLLABUS_URL =
  "https://raw.githubusercontent.com/kunal-kushwaha/DSA-Bootcamp-Java/main/SYLLABUS.md";

const FILES = [
  "01-flow-of-program.md",
  "02-first-java.md",
  "03-conditionals-loops.md",
  "04-functions.md",
  "05-arrays.md",
  "06-searching.md",
  "07-sorting.md",
  "08-strings.md",
  "09-patterns.md",
  "10-recursion.md",
  "11-bitwise.md",
  "12-math.md",
  "13-complexities.md",
  "14-oop.md",
  "15-linkedlist.md",
  "16-stack-queue.md",
  "17-trees.md",
  "18-heaps.md",
];

const LECTURE_FOLDERS: Record<string, string> = {
  "01-flow-of-program": "03-flow of program",
  "02-first-java": "05-first-java-program",
  "03-conditionals-loops": "06-conditions-loops",
  "04-functions": "07-methods",
  "05-arrays": "08-arrays",
  "06-searching": "10-binary search",
  "07-sorting": "11-sorting",
  "08-strings": "12-strings",
  "09-patterns": "13-patterns",
  "10-recursion": "14-recursion",
  "11-bitwise": "16-math",
  "12-math": "16-math",
  "13-complexities": "15-complexity",
  "14-oop": "17-oop",
  "15-linkedlist": "18-linkedlist",
  "16-stack-queue": "19-stacks-n-queues",
  "17-trees": "20-trees",
  "18-heaps": "24-heaps",
};

function toTitle(slug: string): string {
  return slug
    .replace(/\.md$/, "")
    .replace(/^\d+-/, "")
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export const TOPICS: Topic[] = FILES.map((file, i) => {
  const id = file.replace(/\.md$/, "");
  return { id, file, title: toTitle(file), number: i + 1 };
});

export function rawUrl(file: string) {
  return `${RAW_ASSIGN_BASE}/${file}`;
}

export function lectureFolderUrl(id: string): string | null {
  const f = LECTURE_FOLDERS[id];
  return f ? `${LECTURE_HTML_BASE}/${encodeURIComponent(f)}` : null;
}

const GITHUB_API_BASE =
  "https://api.github.com/repos/kunal-kushwaha/DSA-Bootcamp-Java/contents";

export type RepoFile = {
  name: string;
  type: "file" | "dir";
  download_url: string | null;
  html_url: string;
  path: string;
};

export type FileKind = "pdf" | "md" | "txt" | "img" | "other";

const SUPPORTED_EXTS = [".pdf", ".md", ".txt", ".png", ".jpg", ".jpeg", ".gif", ".webp"];

export function isSupportedFile(name: string): boolean {
  const lower = name.toLowerCase();
  return SUPPORTED_EXTS.some((ext) => lower.endsWith(ext));
}

export function fileKind(name: string): FileKind {
  const lower = name.toLowerCase();
  if (lower.endsWith(".pdf")) return "pdf";
  if (lower.endsWith(".md")) return "md";
  if (lower.endsWith(".txt")) return "txt";
  if ([".png", ".jpg", ".jpeg", ".gif", ".webp"].some((e) => lower.endsWith(e))) return "img";
  return "other";
}

export function lectureApiUrl(id: string): string | null {
  const f = LECTURE_FOLDERS[id];
  return f ? `${GITHUB_API_BASE}/lectures/${encodeURIComponent(f)}` : null;
}

export async function fetchTopicFiles(id: string): Promise<RepoFile[]> {
  const url = lectureApiUrl(id);
  if (!url) return [];

  const r = await fetch(url, { headers: { Accept: "application/vnd.github.v3+json" } });
  if (!r.ok) return [];

  const items: RepoFile[] = await r.json();
  if (!Array.isArray(items)) return [];

  const files = items.filter((i) => i.type === "file" && isSupportedFile(i.name));

  const subdirs = items.filter((i) => i.type === "dir");
  for (const dir of subdirs.slice(0, 3)) {
    const sr = await fetch(`${GITHUB_API_BASE}/${dir.path}`, {
      headers: { Accept: "application/vnd.github.v3+json" },
    });
    if (!sr.ok) continue;
    const subitems: RepoFile[] = await sr.json();
    if (Array.isArray(subitems)) {
      files.push(...subitems.filter((i) => i.type === "file" && isSupportedFile(i.name)));
    }
  }

  return files;
}
