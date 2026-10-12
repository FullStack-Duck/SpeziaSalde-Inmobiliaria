const apiUrl = process.env.API_URL ?? "http://localhost:8080";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const authorization = request.headers.get("Authorization");
  let response: Response;
  try {
    response = await fetch(`${apiUrl}/api/consultas/${encodeURIComponent(id)}`, {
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
    { message: data?.detail ?? "No pudimos eliminar la consulta." },
    { status: response.status },
  );
}
