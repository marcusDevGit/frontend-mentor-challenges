const TIME_UNITS = [
  { unit: "year", seconds: 31_536_000 },
  { unit: "month", seconds: 2_592_000 },
  { unit: "week", seconds: 604_800 },
  { unit: "day", seconds: 86_400 },
  { unit: "hour", seconds: 3_600 },
  { unit: "minute", seconds: 60 },
];

const relativeFormatter = new Intl.RelativeTimeFormat("en", {
  numeric: "always",
});

export function formatTimeAgo(timestamp, now = Date.now()) {
  if (typeof timestamp !== "number" || !Number.isFinite(timestamp)) {
    return "just now";
  }

  const diffSeconds = Math.max(0, Math.floor((now - timestamp) / 1000));

  if (diffSeconds < 60) {
    return "just now";
  }

  for (const { unit, seconds } of TIME_UNITS) {
    if (diffSeconds >= seconds) {
      const value = Math.floor(diffSeconds / seconds);
      return relativeFormatter.format(-value, unit);
    }
  }

  return "just now";
}
