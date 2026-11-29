"use client";

import * as React from "react";
import { Check, Copy, ExternalLink, RotateCcw } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";
import { writeClipboardText } from "@/components/tool/CopyButton";
import {
  extractPromptVariables,
  interpolatePromptVariables,
} from "@/lib/research-stages";

interface PromptVariablePlaygroundProps {
  promptId: string;
  content: string;
  locale: string;
}

function renderHighlightedPreview(
  content: string,
  values: Record<string, string>,
): React.ReactNode[] {
  const parts = content.split(/(\{\{[^{}\r\n]{1,40}\}\}|【[^【】\r\n]{1,40}】)/g);
  return parts.map((part, idx) => {
    const doubleBrace = part.match(/^\{\{([^{}\r\n]{1,40})\}\}$/);
    const bracket = part.match(/^【([^【】\r\n]{1,40})】$/);
    const varName = doubleBrace?.[1]?.trim() || bracket?.[1]?.trim();

    if (varName && !/^\d+$/.test(varName)) {
      const filled = values[varName]?.trim();
      return (
        <mark
          key={idx}
          className="rounded-[4px] bg-[var(--brand-soft)] px-1.5 py-0.5 font-medium text-[var(--brand)]"
        >
          {filled || part}
        </mark>
      );
    }

    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function PromptVariablePlayground({
  promptId,
  content,
  locale,
}: PromptVariablePlaygroundProps) {
  const isEn = locale === "en";
  const { showToast } = useToast();
  const variables = React.useMemo(
    () => extractPromptVariables(content),
    [content],
  );
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [copied, setCopied] = React.useState(false);

  const filledContent = React.useMemo(
    () => interpolatePromptVariables(content, values),
    [content, values],
  );

  const hasAnyFilled = Object.values(values).some((v) => v.trim().length > 0);

  async function copyAndTrack(toastMsg: string) {
    await writeClipboardText(filledContent);
    setCopied(true);
    showToast(toastMsg);
    fetch(`/api/prompts/${promptId}/download`, { method: "POST" }).catch(
      () => {},
    );
    window.setTimeout(() => setCopied(false), 2000);
  }

  async function handleLaunchModel(url: string, modelName: string) {
    await copyAndTrack(
      isEn
        ? `Copied! Opening ${modelName}...`
        : `已复制 · 正在打开 ${modelName}…`,
    );
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const models = isEn
    ? [
        { name: "Claude", url: "https://claude.ai/new" },
        { name: "ChatGPT", url: "https://chatgpt.com/" },
        { name: "DeepSeek", url: "https://chat.deepseek.com/" },
      ]
    : [
        { name: "DeepSeek", url: "https://chat.deepseek.com/" },
        { name: "Kimi", url: "https://kimi.moonshot.cn/" },
        { name: "ChatGPT", url: "https://chatgpt.com/" },
      ];

  return (
    <Card className="p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-heading text-base font-bold text-[var(--foreground)]">
            {variables.length > 0
              ? isEn
                ? "Fill Variables & Copy"
                : "填空后一键复制"
              : isEn
                ? "Prompt Template"
                : "提示词正文"}
          </h2>
          {variables.length > 0 && (
            <p className="mt-0.5 text-xs text-[var(--muted-foreground)]">
              {isEn
                ? `Detected ${variables.length} placeholder fields — values are substituted locally in your browser.`
                : `自动识别模板中的 ${variables.length} 个变量（仅在浏览器本地替换，不上传服务器）`}
            </p>
          )}
        </div>
        {hasAnyFilled && (
          <Button
            variant="ghost"
            size="xs"
            onClick={() => setValues({})}
            className="text-xs"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{isEn ? "Reset" : "清空变量"}</span>
          </Button>
        )}
      </div>

      {variables.length > 0 && (
        <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {variables.map((name) => (
            <div key={name}>
              <label
                htmlFor={`var-${name}`}
                className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]"
              >
                {name}
              </label>
              <Input
                id={`var-${name}`}
                value={values[name] || ""}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, [name]: e.target.value }))
                }
                placeholder={isEn ? `Enter ${name}...` : `填写 ${name}…`}
              />
            </div>
          ))}
        </div>
      )}

      <div className="rounded-[10px] border border-[var(--border)] bg-[#f3f0e8] p-4">
        <pre className="whitespace-pre-wrap break-words font-mono text-[13px] leading-[1.68] text-[var(--foreground)]">
          {renderHighlightedPreview(content, values)}
        </pre>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <Button
          variant="default"
          size="default"
          onClick={() =>
            copyAndTrack(isEn ? "Copied" : "已复制")
          }
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          <span>
            {copied
              ? isEn
                ? "Copied"
                : "已复制"
              : isEn
                ? "Copy Prompt"
                : "复制提示词"}
          </span>
        </Button>

        {models.map((m, idx) => (
          <Button
            key={m.name}
            variant="outline"
            size="sm"
            onClick={() => handleLaunchModel(m.url, m.name)}
          >
            <span>
              {idx === 0
                ? isEn
                  ? `Copy & Open ${m.name}`
                  : `复制并打开 ${m.name}`
                : m.name}
            </span>
            <ExternalLink className="h-3 w-3 opacity-60" />
          </Button>
        ))}
      </div>
    </Card>
  );
}
