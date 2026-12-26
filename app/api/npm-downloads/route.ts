const PACKAGE_NAME = "atom-lite";
const FIRST_PUBLISHED_DAY = "2015-01-10";
const REVALIDATE_SECONDS = 3600;

export async function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const endpoint = `https://api.npmjs.org/downloads/point/${FIRST_PUBLISHED_DAY}:${today}/${PACKAGE_NAME}`;

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: "application/json" },
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      throw new Error(`npm downloads API responded ${response.status}`);
    }

    const payload: unknown = await response.json();
    const downloads =
      typeof payload === "object" && payload !== null && "downloads" in payload
        ? (payload as { downloads?: unknown }).downloads
        : undefined;

    if (typeof downloads !== "number" || !Number.isFinite(downloads)) {
      throw new Error("npm downloads API returned no numeric total");
    }

    return Response.json(
      { package: PACKAGE_NAME, total: downloads },
      {
        headers: {
          "Cache-Control": `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=86400`,
        },
      },
    );
  } catch (error) {
    console.error("[npm-downloads]", error);
    return Response.json(
      { error: "npm downloads unavailable" },
      { status: 502, headers: { "Cache-Control": "no-store" } },
    );
  }
}
