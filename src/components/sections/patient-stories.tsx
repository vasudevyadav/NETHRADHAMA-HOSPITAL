import { Testimonials, type Card } from "./testimonials";

function cleanText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function httpsUrl(value: unknown) {
  try {
    const url = new URL(cleanText(value));
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

function parseStory(value: unknown): Card[] {
  if (!value || typeof value !== "object") return [];
  const record = value as Record<string, unknown>;
  const name = cleanText(record.name);
  if (!name) return [];
  if (record.kind === "quote") {
    const quote = cleanText(record.quote);
    return quote ? [{ kind: "quote", name, quote, role: cleanText(record.role) || "Patient" }] : [];
  }
  if (record.kind === "video") {
    const caption = cleanText(record.caption);
    if (!caption) return [];
    const image = cleanText(record.image);
    const safeImage = /^\/images\/[\w/.-]+$/.test(image) && !image.includes("..") ? image : httpsUrl(image);
    return [{ kind: "video", name, caption, image: safeImage, videoUrl: httpsUrl(record.videoUrl) }];
  }
  return [];
}

async function getStories(): Promise<Card[]> {
  const endpoint = process.env.PATIENT_STORIES_API_URL;
  if (!endpoint) return [];
  try {
    const response = await fetch(endpoint, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(4000),
    });
    if (!response.ok) return [];
    const data: unknown = await response.json();
    return Array.isArray(data) ? data.flatMap(parseStory) : [];
  } catch {
    return [];
  }
}

export async function PatientStories() {
  return <Testimonials stories={await getStories()} />;
}
