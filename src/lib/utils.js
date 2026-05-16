import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatPercent(value) {
  return `${Math.round(value || 0)}%`;
}

export function toCsv(rows, headers) {
  const escape = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
  return [
    headers.map((header) => escape(header.label)).join(","),
    ...rows.map((row) => headers.map((header) => escape(row[header.key])).join(","))
  ].join("\n");
}

export function downloadFile(filename, content, type = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function getBrowserMetadata() {
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  };
}

export function isLocked(createdAt, lockHours = 2) {
  return Date.now() - new Date(createdAt).getTime() > lockHours * 60 * 60 * 1000;
}
