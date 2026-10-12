const apiUrl = process.env.API_URL ?? "http://localhost:8080";

export async function POST(request: Request) {
  const body = (await request.json()) as { email?: string; password?: string };

  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: body.email ?? "", password: body.password ?? "" }),
      cache: "no-store",
    });
  } catch {
    return Response.json(
      { message: "El backend no está corriendo en el puerto 8080." },
      { status: 503 },
    );
  }

  const data = (await response.json().catch(() => null)) as { detail?: string; token?: string; email?: string; name?: string } | null;
  if (!response.ok) {
    return Response.json(
      { message: data?.detail ?? "No pudimos iniciar sesión." },
      { status: response.status },
    );
  }

  return Response.json({
    token: data?.token ?? "",
    email: data?.email ?? "",
    name: data?.name ?? "",
  });
}
