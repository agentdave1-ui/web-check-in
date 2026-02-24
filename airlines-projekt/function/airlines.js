export async function handler() {
  try {
    const res = await fetch("https://api.instantwebtools.net/v1/airlines", {
      headers: { "accept": "application/json" }
    });

    if (!res.ok) {
      return {
        statusCode: res.status,
        body: JSON.stringify({ error: "Upstream error", status: res.status })
      };
    }

    const data = await res.json();

    return {
      statusCode: 200,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=3600"
      },
      body: JSON.stringify(data)
    };
  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Function failed", message: String(e) })
    };
  }
}