export function isPinResetDemoEnabled() {
  return process.env.VERCEL_ENV === "preview"
    || (process.env.NODE_ENV === "development" && process.env.VERCEL_ENV !== "production");
}
