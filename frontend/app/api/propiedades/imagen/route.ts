const apiUrl = process.env.API_URL ?? "http://localhost:8080";

export async function POST(request: Request) {
  const authorization = request.headers.get("Authorization");
  const contentType = request.headers.get("Content-Type");
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/propiedades/imagen`, {
      method: "POST",
      headers: {
        ...(authorization ? { Authorization: authorization } : {}),
        ...(contentType ? { "Content-Type": contentType } : {}),
      },
      body: await request.arrayBuffer(),
      cache: "no-store",
    });
  } catch {
    return Response.json({ message: "El backend no está corriendo en el puerto 8080." }, { status: 503 });
  }

  const data = (await response.json().catch(() => null)) as { detail?: string; image?: string } | null;
  if (!response.ok) {
    return Response.json({ message: data?.detail ?? "No pudimos guardar la foto." }, { status: response.status });
  }
  return Response.json(data);
}
