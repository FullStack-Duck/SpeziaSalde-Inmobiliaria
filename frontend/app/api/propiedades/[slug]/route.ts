const apiUrl = process.env.API_URL ?? "http://localhost:8080";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function PUT(request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const authorization = request.headers.get("Authorization");
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/propiedades/${encodeURIComponent(slug)}`, {
      method: "PUT",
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

export async function DELETE(request: Request, context: RouteContext) {
  const { slug } = await context.params;
  const authorization = request.headers.get("Authorization");
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/propiedades/${encodeURIComponent(slug)}`, {
      method: "DELETE",
      headers: authorization ? { Authorization: authorization } : {},
      cache: "no-store",
    });
  } catch {
    return Response.json({ message: "El backend no está corriendo en el puerto 8080." }, { status: 503 });
  }

  if (response.status === 204) {
    return new Response(null, { status: 204 });
  }

  const data = (await response.json().catch(() => null)) as { detail?: string } | null;
  return Response.json(
    { message: data?.detail ?? "No pudimos eliminar la propiedad." },
    { status: response.status },
  );
}
