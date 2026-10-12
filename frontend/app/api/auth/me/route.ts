const apiUrl = process.env.API_URL ?? "http://localhost:8080";

export async function GET(request: Request) {
  const authorization = request.headers.get("Authorization");
  if (!authorization) {
    return Response.json({ message: "Tenés que iniciar sesión." }, { status: 401 });
  }

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/auth/me`, {
      headers: { Authorization: authorization },
      cache: "no-store",
    });
  } catch {
    return Response.json(
      { message: "El backend no está corriendo en el puerto 8080." },
      { status: 503 },
    );
  }

  const data = (await response.json().catch(() => null)) as { detail?: string; email?: string; name?: string } | null;
  if (!response.ok) {
    return Response.json(
      { message: data?.detail ?? "La sesión no es válida." },
      { status: response.status },
    );
  }

  return Response.json({ email: data?.email ?? "", name: data?.name ?? "" });
}
