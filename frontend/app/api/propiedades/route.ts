const apiUrl = process.env.API_URL ?? "http://localhost:8080";

export async function POST(request: Request) {
  return forward(request, `${apiUrl}/api/propiedades`, "POST");
}

async function forward(request: Request, url: string, method: string) {
  const authorization = request.headers.get("Authorization");
  let response: Response;
  try {
    response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...(authorization ? { Authorization: authorization } : {}),
      },
      body: await request.text(),
      cache: "no-store",
    });
  } catch {
    return Response.json({ message: "El backend no está corriendo en el puerto 8080." }, { status: 503 });
  }

  const data = (await response.json().catch(() => null)) as { detail?: string } | null;
  if (!response.ok) {
    return Response.json({ message: data?.detail ?? "No pudimos guardar la propiedad." }, { status: response.status });
  }
  return Response.json(data);
}
