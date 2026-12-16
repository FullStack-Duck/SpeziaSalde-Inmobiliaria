const apiUrl = process.env.API_URL ?? "http://localhost:8080";

async function forward(request: Request, method: string) {
  const authorization = request.headers.get("Authorization");
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/seguros`, {
      method,
      headers: {
        ...(method === "POST" ? { "Content-Type": "application/json" } : {}),
        ...(authorization ? { Authorization: authorization } : {}),
      },
      body: method === "POST" ? await request.text() : undefined,
      cache: "no-store",
    });
  } catch {
    return Response.json({ message: "El backend no está corriendo en el puerto 8080." }, { status: 503 });
  }

  if (response.status === 204) {
    return new Response(null, { status: 204 });
  }

  const data = (await response.json().catch(() => null)) as { detail?: string } | null;
  if (!response.ok) {
    return Response.json({ message: data?.detail ?? "No pudimos enviar el pedido." }, { status: response.status });
  }
  return Response.json(data, { status: response.status });
}

export async function POST(request: Request) {
  return forward(request, "POST");
}

export async function GET(request: Request) {
  return forward(request, "GET");
}
