export async function askAbhirup(message) {
  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) throw new Error();
    return (await response.json()).reply;
  } catch {
    return "Sorry, I couldn't reply. Please try again later.";
  }
}
