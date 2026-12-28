/* Fetch helper for the admin API. Throws an Error carrying a readable message and any field errors. */
export async function call(method, path, body) {
  let res;
  try {
    res = await fetch(`/api/admin/${path}`, {
      method,
      ...(body instanceof FormData ? { body } : body && { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }),
    });
  } catch {
    throw new Error('Could not reach the server. Check your connection and try again.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.message || 'Something went wrong. Nothing was saved.'), { errors: data.errors });
  return data;
}
