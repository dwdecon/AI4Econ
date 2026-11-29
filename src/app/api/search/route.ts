import { NextResponse } from "next/server";
import { serverDb } from "@/lib/rdb-server";
import { extractRowId } from "@/lib/rdb-utils";
import {
  expandSearchSynonyms,
  mapToResearchStage,
  type ResearchStageKey,
} from "@/lib/research-stages";

interface SearchHit {
  id: string;
  kind: "prompt" | "skill" | "tool";
  title: string;
  description: string;
  stage: ResearchStageKey;
  href: string;
}

function sanitizeTerm(term: string): string {
  return term.replace(/[(),%_\\]/g, " ").replace(/\s+/g, " ").trim();
}

function buildOrFilter(terms: string[], columns: string[]): string {
  const clauses: string[] = [];
  for (const term of terms) {
    const clean = sanitizeTerm(term);
    if (!clean) continue;
    const pattern = `%${clean}%`;
    for (const col of columns) {
      clauses.push(`${col}.ilike.${pattern}`);
    }
  }
  return clauses.join(",");
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawQuery = (searchParams.get("q") || "").trim();

  if (!rawQuery) {
    return NextResponse.json({ prompts: [], skills: [], tools: [] });
  }

  if (rawQuery.length > 120) {
    return NextResponse.json({ error: "Query too long." }, { status: 400 });
  }

  const terms = expandSearchSynonyms(rawQuery);
  const promptOr = buildOrFilter(terms, ["title", "description", "category", "tags"]);
  const skillOr = buildOrFilter(terms, [
    "title",
    "title_zh",
    "description",
    "description_zh",
    "category",
    "subcategory",
    "tags",
  ]);
  const toolOr = buildOrFilter(terms, ["title", "description", "category", "subcategory", "tags"]);

  try {
    const [promptRes, skillRes, toolRes] = await Promise.all([
      promptOr
        ? serverDb
            .from("prompt")
            .select("_id,title,description,category,subcategory")
            .eq("status", "PUBLISHED")
            .or(promptOr)
            .limit(5)
        : Promise.resolve({ data: [], error: null }),
      skillOr
        ? serverDb
            .from("skill")
            .select("_id,title,title_zh,description,description_zh,category,subcategory")
            .eq("status", "PUBLISHED")
            .or(skillOr)
            .limit(5)
        : Promise.resolve({ data: [], error: null }),
      toolOr
        ? serverDb
            .from("tool")
            .select("_id,title,description,category,subcategory")
            .eq("status", "PUBLISHED")
            .or(toolOr)
            .limit(5)
        : Promise.resolve({ data: [], error: null }),
    ]);

    const prompts: SearchHit[] = ((promptRes.data as any[]) || [])
      .map((row) => {
        const id = extractRowId(row);
        if (!id) return null;
        return {
          id,
          kind: "prompt" as const,
          title: String(row.title || id),
          description: String(row.description || ""),
          stage: mapToResearchStage(row.category, row.subcategory),
          href: `/prompts/${id}`,
        };
      })
      .filter(Boolean) as SearchHit[];

    const skills: SearchHit[] = ((skillRes.data as any[]) || [])
      .map((row) => {
        const id = extractRowId(row);
        if (!id) return null;
        return {
          id,
          kind: "skill" as const,
          title: String(row.title_zh || row.title || id),
          description: String(row.description_zh || row.description || ""),
          stage: mapToResearchStage(row.category, row.subcategory),
          href: `/skills/${id}`,
        };
      })
      .filter(Boolean) as SearchHit[];

    const tools: SearchHit[] = ((toolRes.data as any[]) || [])
      .map((row) => {
        const id = extractRowId(row);
        if (!id) return null;
        return {
          id,
          kind: "tool" as const,
          title: String(row.title || id),
          description: String(row.description || ""),
          stage: mapToResearchStage(row.category, row.subcategory),
          href: `/tools/${id}`,
        };
      })
      .filter(Boolean) as SearchHit[];

    return NextResponse.json({ prompts, skills, tools });
  } catch (error) {
    console.error("[api/search] failed:", error);
    return NextResponse.json({ prompts: [], skills: [], tools: [] });
  }
}
