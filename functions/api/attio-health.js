export async function onRequest(context) {
  try {
    const response = await fetch('https://api.attio.com/v2/self', {
      headers: {
        Authorization: `Bearer ${context.env.ATTIO_API_KEY}`,
      },
    });

    if (!response.ok) {
      return Response.json({ ok: false, status: response.status }, { status: 502 });
    }

    const data = await response.json();
    return Response.json({ ok: true, workspace: data?.data?.workspace?.name ?? null });
  } catch (err) {
    return Response.json({ ok: false, error: err.message }, { status: 500 });
  }
}
