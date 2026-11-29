"use client";

import * as React from "react";

export default function DetailViewTracker({
  endpoint,
  body,
}: {
  endpoint: string;
  body?: Record<string, unknown>;
}) {
  const sent = React.useRef(false);

  React.useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    fetch(endpoint, {
      method: "POST",
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    }).catch(() => {});
  }, [endpoint, body]);

  return null;
}
