import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Utility for merging tailwind classes safely using clsx and tailwind-merge.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Formats a currency amount to INR or USD as per trade context.
 * Useful for Bill of Entry or Invoice processing.
 */
export function formatCurrency(
  amount: number,
  currency: "INR" | "USD" = "INR",
  locale: string = "en-IN"
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: currency,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Standardized date formatting for Indian legal documents and circulars.
 */
export function formatDate(date: string | Date | number): string {
  const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

/**
 * Determines the Tailwind color class based on the risk score (0-100).
 * Used in the Compliance Dashboard.
 */
export function getRiskScoreColor(score: number): string {
  if (score < 30) return "text-emerald-600 bg-emerald-50 border-emerald-200";
  if (score < 70) return "text-amber-600 bg-amber-50 border-amber-200";
  return "text-red-600 bg-red-50 border-red-200";
}

/**
 * Maps compliance case status to UI-friendly labels and colors.
 */
export function formatCaseStatus(status: string) {
  const statusMap: Record<string, { label: string; color: string }> = {
    Draft: { label: "Draft", color: "bg-slate-100 text-slate-700" },
    Analyzing: { label: "In Analysis", color: "bg-blue-100 text-blue-700 animate-pulse" },
    Verified: { label: "Verified", color: "bg-green-100 text-green-700" },
    Flagged: { label: "Action Required", color: "bg-red-100 text-red-700" },
  };

  return statusMap[status] || { label: status, color: "bg-gray-100 text-gray-700" };
}

/**
 * Validates document extensions for FEMA/Customs filings.
 */
export function isValidDocument(fileName: string): boolean {
  const allowedExtensions = ["pdf", "jpg", "jpeg", "png", "tiff"];
  const extension = fileName.split(".").pop()?.toLowerCase();
  return extension ? allowedExtensions.includes(extension) : false;
}

/**
 * Converts file size bytes to human-readable strings.
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

/**
 * Truncates long legal text or agent thought processes for UI previews.
 */
export function truncateText(text: string, length: number = 100): string {
  if (!text) return "";
  return text.length > length ? `${text.substring(0, length)}...` : text;
}

/**
 * Normalizes IEC (Import Export Code) to ensure consistency.
 */
export function normalizeIECCode(iec: string): string {
  return iec.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
}

/**
 * Helper to parse agentic JSON responses from the Python FastAPI backend.
 * Safely handles potential markdown-wrapped JSON from LLMs.
 */
export function parseAgentResponse<T>(rawResponse: string): T | null {
  try {
    const cleanJson = rawResponse.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanJson) as T;
  } catch (error) {
    console.error("Failed to parse agent response:", error);
    return null;
  }
}

/**
 * Generates a clean URL for document preview stored in Supabase storage.
 */
export function getDocPreviewUrl(
  bucket: string,
  path: string,
  supabaseUrl: string
): string {
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
}

/**
 * Delay function for handling UI state transitions or polling.
 */
export const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Check if a string is a valid UUID (used for case_id or session_id validation).
 */
export function isValidUUID(uuid: string): boolean {
  const regex = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return regex.test(uuid);
}

/**
 * Deep merge objects for agent state updates.
 */
export function mergeAgentState(oldState: any, newState: any) {
  return {
    ...oldState,
    ...newState,
    metadata: {
      ...oldState.metadata,
      ...newState.metadata,
      updated_at: new Date().toISOString(),
    },
  };
}