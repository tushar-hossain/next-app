export async function GET() {
  const data = {
    status: "true",
    message: "All data GET",
  };

  return Response.json({ data });
}
