const apiUrl = process.env.API_URL ?? "http://localhost:8080";

type RouteContext = {
  params: Promise<{ name: string }>;
};

export async function GET(request: Request, context: RouteContext) {
  const { name } = await context.params;
  const authorization = request.headers.get("Authorization");
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/seguros/archivos/${encodeURIComponent(name)}`, {
      headers: authorization ? { Authorization: authorization } : {},
      cache: "no-store",
    });
  } catch {
    return Response.json({ message: "El backend no está corriendo en el puerto 8080." }, { status: 503 });
  }

  if (!response.ok) {
    const data = (await response.json().catch(() => null)) as { detail?: string } | null;
    return Response.json({ message: data?.detail ?? "No pudimos abrir la foto." }, { status: response.status });
  }

  return new Response(await response.arrayBuffer(), {
    status: 200,
    headers: {
      "Content-Type": response.headers.get("Content-Type") ?? "application/octet-stream",
    },
  });
}
