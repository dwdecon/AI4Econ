import type { ReactNode } from "react";

export type SkillBrandKey =
  | "stata"
  | "r"
  | "python"
  | "latex"
  | "arxiv"
  | "github"
  | "excalidraw"
  | "pytorch"
  | "claude"
  | "codex"
  | "cursor";

export const SKILL_BRAND_META: Record<
  SkillBrandKey,
  { label: string; shortLabel: string }
> = {
  stata: { label: "Stata", shortLabel: "Stata" },
  r: { label: "R", shortLabel: "R" },
  python: { label: "Python", shortLabel: "Python" },
  latex: { label: "LaTeX / TeX", shortLabel: "LaTeX" },
  arxiv: { label: "arXiv", shortLabel: "arXiv" },
  github: { label: "GitHub", shortLabel: "GitHub" },
  excalidraw: { label: "Excalidraw", shortLabel: "Excalidraw" },
  pytorch: { label: "PyTorch", shortLabel: "PyTorch" },
  claude: { label: "Claude Code", shortLabel: "Claude" },
  codex: { label: "Codex", shortLabel: "Codex" },
  cursor: { label: "Cursor", shortLabel: "Cursor" },
};

const BRAND_SLUG_OVERRIDES: Record<string, SkillBrandKey | null> = {
  // Single-tool Stata
  "dylantmoore/stata-skill/stata": "stata",
  "dylantmoore/stata-skill/stata-accounting-research": "stata",
  "dylantmoore/stata-skill/stata-c-plugins": "stata",
  "dylantmoore/stata-skill/stata-skill-contributor": "stata",
  "pedrohcgs/claude-code-my-workflow/stata-replication": "stata",
  // Single-tool R
  "analysis/r-econometrics": "r",
  "pedrohcgs/claude-code-my-workflow/data-analysis": "r",
  "pedrohcgs/claude-code-my-workflow/simulation-study": "r",
  // Single-tool Python
  "analysis/python-panel-data": "python",
  "data/api-data-fetcher": "python",
  "lingzhi227/agent-research-skills/figure-generation": "python",
  "lingzhi227/agent-research-skills/data-analysis": "python",
  "lingzhi227/agent-research-skills/experiment-code": "python",
  // Single-ecosystem LaTeX / BibTeX / Beamer
  "lingzhi227/agent-research-skills/table-generation": "latex",
  "writing/latex-tables": "latex",
  "lingzhi227/agent-research-skills/latex-formatting": "latex",
  "fcakyon/phd-skills/latex-setup": "latex",
  "lingzhi227/agent-research-skills/paper-compilation": "latex",
  "lingzhi227/agent-research-skills/citation-management": "latex",
  "lingzhi227/agent-research-skills/slide-generation": "latex",
  "lingzhi227/agent-research-skills/paper-assembly": "latex",
  "lingzhi227/agent-research-skills/backward-traceability": "latex",
  "meleantonio/awesome-econ-ai-stuff/latex-econ-model": "latex",
  "scunning1975/MixtapeTools/bibcheck": "latex",
  "scunning1975/MixtapeTools/beautiful_deck": "latex",
  "hanlulong/econ-slides-skill/econ-slides": "latex",
  // Single-source arXiv reproduction
  "fcakyon/phd-skills/reproduce": "arxiv",
  // GitHub repo workflow
  "lingzhi227/agent-research-skills/github-research": "github",
  "fcakyon/phd-skills/research-publishing": "github",
  // Excalidraw canvas
  "lingzhi227/agent-research-skills/excalidraw-skill": "excalidraw",
  // Multi-language or framework-agnostic skills (leave unbadged so single-language badges remain exact)
  "pedrohcgs/claude-code-my-workflow/power-analysis": null,
  "pedrohcgs/claude-code-my-workflow/differential-audit": null,
  "data/stata-data-cleaning": null,
  "fcakyon/phd-skills/dataset-curation": null,
  "fcakyon/phd-skills/compare": null,
  "fcakyon/phd-skills/debug": null,
  "fcakyon/phd-skills/launch": null,
  "fcakyon/phd-skills/experiment-design": null,
  "lingzhi227/agent-research-skills/code-debugging": null,
  "lingzhi227/agent-research-skills/atomic-decomposition": null,
  "lingzhi227/agent-research-skills/literature-search": null,
  "lingzhi227/agent-research-skills/survey-generation": null,
  "lingzhi227/agent-research-skills/paper-to-code": null,
  "lingzhi227/agent-research-skills/symbolic-equation": null,
  "lingzhi227/agent-research-skills/math-reasoning": null,
  "lingzhi227/agent-research-skills/algorithm-design": null,
  "hanlulong/econ-writing-skill/econ-write": null,
  "writing/academic-paper-writer": null,
  "literature/lit-review-assistant": null,
  "pedrohcgs/claude-code-my-workflow/lit-review": null,
  "pedrohcgs/claude-code-my-workflow/respond-to-referees": null,
  "pedrohcgs/claude-code-my-workflow/audit-reproducibility": null,
  "pedrohcgs/claude-code-my-workflow/replication-package": null,
  "pedrohcgs/claude-code-my-workflow/capture-environment": null,
  "pedrohcgs/claude-code-my-workflow/challenge": null,
  "pedrohcgs/claude-code-my-workflow/preregister": null,
  "pedrohcgs/claude-code-my-workflow/interview-me": null,
  "pedrohcgs/claude-code-my-workflow/research-ideation": null,
  "ideation/research-ideation": null,
  "lingzhi227/agent-research-skills/deep-research": null,
  // Theory, structural modeling, DSGE & frontier methodology suites (keep unbadged / non-single-language)
  "James-Traina/compound-science/structural-modeling": null,
  "James-Traina/compound-science/game-theory": null,
  "James-Traina/compound-science/identification-proofs": null,
  "James-Traina/compound-science/bayesian-estimation": null,
  "EconSolider/dynare-copilot/dynare-copilot": null,
  "econagora/econ-frontier-workflows/theory-model-sketching": null,
  "econagora/econ-frontier-workflows/prover-verifier-judge": null,
  "econagora/econ-frontier-workflows/duckdb-microdata-panel": null,
  "econagora/econ-frontier-workflows/cross-artifact-referee-audit": null,
  // Renowned economist & World Bank GitHub suites (multi-language or workflow-agnostic -> unbadged)
  "meleantonio/awesome-econ-ai-stuff/general-equilibrium-model-builder": null,
  "scunning1975/MixtapeTools/referee2": null,
  "scunning1975/MixtapeTools/blindspot": null,
  "claesbackman/AI-research-feedback/review-paper": null,
  "claesbackman/AI-research-feedback/review-pap": null,
  "claesbackman/AI-research-feedback/review-grant": null,
  "claesbackman/AI-research-feedback/review-paper-code": null,
  "chrisblattman/claudeblattman/research-council": null,
  "chrisblattman/claudeblattman/proposal-write": null,
  "worldbank/wb-reproducible-research-repository/wb-reproducibility-package": null,
  "hanlulong/econ-paper-review-skill/econ-review": null,
};

export function resolveSkillPrimaryBrand(input: {
  id: string;
  title?: string;
  platforms?: string[];
  tags?: string[];
  subcategory?: string | null;
}): SkillBrandKey | null {
  if (Object.prototype.hasOwnProperty.call(BRAND_SLUG_OVERRIDES, input.id)) {
    return BRAND_SLUG_OVERRIDES[input.id] ?? null;
  }

  const hay = [
    input.id,
    input.title || "",
    input.subcategory || "",
    ...(input.platforms || []),
    ...(input.tags || []),
  ]
    .join(" ")
    .toLowerCase();

  const isStata = /\bstata\b|\.do\b|reghdfe|esttab/.test(hay);
  const isR =
    (input.platforms || []).some((p) => /^r$/i.test(p.trim())) ||
    /\br-econometrics\b|\bfixest\b/.test(hay);
  const isPython =
    (input.platforms || []).some((p) => /python/i.test(p)) ||
    /\bpython\b/.test(hay);

  // Multi-language statistical skills should not wear a single language logo.
  if (Number(isStata) + Number(isR) + Number(isPython) >= 2) {
    return null;
  }

  if (isStata) return "stata";
  if (/\bexcalidraw\b/.test(hay)) return "excalidraw";
  if (/\barxiv\b/.test(hay)) return "arxiv";
  if (/\bpytorch\b|\btorch\b/.test(hay)) return "pytorch";
  if (/\blatex\b|\bbeamer\b|\bbibtex\b|三线表/.test(hay)) return "latex";
  if (/\bgithub\b/.test(hay)) return "github";
  if (isR) return "r";
  if (isPython) return "python";
  return null;
}

export function SkillBrandIcon({
  brand,
  variant = "color",
  className = "h-3.5 w-3.5",
}: {
  brand: SkillBrandKey;
  variant?: "color" | "mono";
  className?: string;
}): ReactNode {
  const mono = variant === "mono";

  switch (brand) {
    case "stata": {
      const c = mono ? "currentColor" : "#1A5F8B";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <g fill={c}>
            <rect x="2" y="2" width="5.5" height="5.5" rx="1.15" />
            <rect x="9.25" y="2" width="5.5" height="5.5" rx="1.15" />
            <rect x="2" y="9.25" width="5.5" height="5.5" rx="1.15" />
            <rect x="9.25" y="9.25" width="5.5" height="5.5" rx="1.15" />
            <rect x="16.5" y="9.25" width="5.5" height="5.5" rx="1.15" />
            <rect x="2" y="16.5" width="5.5" height="5.5" rx="1.15" />
            <rect x="9.25" y="16.5" width="5.5" height="5.5" rx="1.15" />
            <rect x="16.5" y="16.5" width="5.5" height="5.5" rx="1.15" />
          </g>
        </svg>
      );
    }

    case "r": {
      const ring = mono ? "currentColor" : "#9AA2AE";
      const letter = mono ? "currentColor" : "#1F65B6";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <ellipse
            cx="10.8"
            cy="11"
            rx="8.6"
            ry="6.6"
            stroke={ring}
            strokeWidth="2.5"
            opacity={mono ? 0.55 : 0.9}
          />
          <path
            d="M11 8.4h4.45c2.2 0 3.7 1.2 3.7 3.05 0 1.45-.9 2.55-2.3 2.9l2.7 5.25h-2.95l-2.3-4.8h-0.8V19.6H11V8.4Zm2.5 2.15v2.45h1.65c0.95 0 1.55-.48 1.55-1.23 0-.75-.6-1.22-1.55-1.22H13.5Z"
            fill={letter}
          />
        </svg>
      );
    }

    case "python": {
      const topFill = mono ? "currentColor" : "#3776AB";
      const botFill = mono ? "currentColor" : "#D59B2D";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M11.9 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.1S3.2 6.7 3.2 11.2c0 4.5 2.5 4.3 2.5 4.3h1.5v-2.1s-.1-2.5 2.5-2.5h4.3s2.4 0 2.4-2.3V4.8s.4-2.3-4.5-2.3Zm-2.3 1.35a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill={topFill}
          />
          <path
            d="M12.1 21.5c4.4 0 4.1-1.9 4.1-1.9v-2H12v-.6h5.9s2.9.3 2.9-4.2c0-4.5-2.5-4.3-2.5-4.3h-1.5v2.1s.1 2.5-2.5 2.5H10s-2.4 0-2.4 2.3v3.8s-.4 2.3 4.5 2.3Zm2.3-1.35a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill={botFill}
            opacity={mono ? 0.65 : 1}
          />
        </svg>
      );
    }

    case "latex": {
      const c = mono ? "currentColor" : "#1B5E57";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <text
            x="1.5"
            y="14.5"
            fill={c}
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="11.5"
            fontWeight="700"
          >
            T
          </text>
          <text
            x="8.2"
            y="18.2"
            fill={c}
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="11.2"
            fontWeight="700"
          >
            E
          </text>
          <text
            x="14.3"
            y="14.5"
            fill={c}
            fontFamily="Georgia, 'Times New Roman', serif"
            fontSize="11.5"
            fontWeight="700"
          >
            X
          </text>
        </svg>
      );
    }

    case "arxiv": {
      const red = mono ? "currentColor" : "#B31B1B";
      const slate = mono ? "currentColor" : "#5F5B54";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M5.5 4.5 18.5 19.5"
            stroke={slate}
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity={mono ? 0.55 : 0.9}
          />
          <path
            d="M18.5 4.5 5.5 19.5"
            stroke={red}
            strokeWidth="2.9"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.1" fill={red} />
        </svg>
      );
    }

    case "github": {
      const c = mono ? "currentColor" : "#24292F";
      return (
        <svg viewBox="0 0 24 24" fill={c} className={className} aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.25C6.615 2.25 2.25 6.615 2.25 12a9.752 9.752 0 0 0 6.668 9.254c.488.09.666-.212.666-.47 0-.232-.008-.847-.013-1.662-2.712.59-3.285-1.307-3.285-1.307-.444-1.126-1.083-1.426-1.083-1.426-.885-.605.067-.593.067-.593.979.069 1.494 1.005 1.494 1.005.87 1.491 2.283 1.06 2.839.81.089-.63.34-1.06.619-1.304-2.165-.246-4.442-1.083-4.442-4.82 0-1.065.38-1.936 1.004-2.618-.1-.247-.435-1.239.095-2.582 0 0 .819-.262 2.681 1a9.354 9.354 0 0 1 4.882 0c1.861-1.262 2.679-1 2.679-1 .532 1.343.197 2.335.097 2.582.625.682 1.002 1.553 1.002 2.618 0 3.747-2.28 4.571-4.453 4.812.35.302.662.897.662 1.808 0 1.306-.012 2.359-.012 2.68 0 .26.176.564.671.469A9.752 9.752 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75Z"
          />
        </svg>
      );
    }

    case "excalidraw": {
      const c = mono ? "currentColor" : "#5B57D1";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="4.2"
            stroke={c}
            strokeWidth="2"
          />
          <path
            d="M8.5 15.5 15.5 8.5M11.5 8.5h4v4"
            stroke={c}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8" cy="16" r="1.4" fill={c} />
        </svg>
      );
    }

    case "pytorch": {
      const c = mono ? "currentColor" : "#E04B2B";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M17.2 7.8a7.4 7.4 0 1 1-10.4 0l3.8-3.8c.5-.5 1.4-.15 1.4.58V7.4c0 .5.4.9.9.9h.7"
            stroke={c}
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="15.8" cy="6.2" r="1.65" fill={c} />
        </svg>
      );
    }

    case "claude": {
      const c = mono ? "currentColor" : "#D97757";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <g stroke={c} strokeWidth="2.1" strokeLinecap="round">
            <line x1="12" y1="3" x2="12" y2="21" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
            <line x1="18.4" y1="5.6" x2="5.6" y2="18.4" />
          </g>
          <circle cx="12" cy="12" r="2.2" fill={c} />
        </svg>
      );
    }

    case "codex": {
      const c = mono ? "currentColor" : "#1F6F5B";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 3.2 19.6 7.6v8.8L12 20.8 4.4 16.4V7.6L12 3.2Z"
            stroke={c}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="m9.5 9.5-2.6 2.5 2.6 2.5M14.5 9.5l2.6 2.5-2.6 2.5M12.9 8.7l-1.8 6.6"
            stroke={c}
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case "cursor": {
      const c = mono ? "currentColor" : "#18181B";
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z"
            stroke={c}
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path d="M12 2.8v9.2l8 4.6" stroke={c} strokeWidth="1.6" opacity="0.65" />
          <path d="M12 12 4 16.6" stroke={c} strokeWidth="1.6" opacity="0.65" />
        </svg>
      );
    }
  }
}
