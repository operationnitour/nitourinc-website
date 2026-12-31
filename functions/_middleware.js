// Cloudflare Pages: meneruskan kiriman formulir ke Netlify Forms, supaya data tetap masuk ke tempat yang sama.
// GET dilayani seperti biasa. File ini tidak dipakai saat situs berjalan di Netlify.
const TUJUAN = 'https://wonderful-cocada-ea4918.netlify.app/';
const TERIMA_KASIH = { '/thank-you.html': '/thank-you', '/thank-you': '/thank-you', '/thank-you-apply.html': '/thank-you-apply', '/thank-you-apply': '/thank-you-apply', '/': null };
const FORMULIR = ['crew-request', 'crew-application', 'crew-confirmation'];
const MAKS = 8 * 1024 * 1024; // batas kiriman Netlify Forms

function gagal(status) {
  return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Not sent | Nitour Indo Inc.</title><body style="font:17px/1.6 Arial,sans-serif;max-width:640px;margin:60px auto;padding:0 20px;color:#14213D"><h1>Your form was not sent</h1><p>Please go back and try again, or email <a href="mailto:operation@nitourinc.com">operation@nitourinc.com</a>.</p><p lang="id">Formulir belum terkirim. Silakan kembali dan coba lagi, atau kirim email ke alamat di atas.</p>',
    { status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } });
}

export async function onRequest({ request, next, env }) {
  if (request.method !== 'POST') return next();
  const url = new URL(request.url);
  if (!(url.pathname in TERIMA_KASIH)) return new Response('Not found', { status: 404 });
  const asal = request.headers.get('origin');
  if (asal && asal !== url.origin) return gagal(403);
  const tipe = request.headers.get('content-type') || '';
  if (Number(request.headers.get('content-length') || 0) > MAKS) return gagal(413);
  try {
    const isi = await request.arrayBuffer();
    if (isi.byteLength > MAKS) return gagal(413);
    const data = await new Response(isi, { headers: { 'content-type': tipe } }).formData();
    if (!FORMULIR.includes(data.get('form-name'))) return gagal(400);
    const r = await fetch(env.FORM_TUJUAN || TUJUAN, {
      method: 'POST', body: isi, redirect: 'manual',
      headers: { 'content-type': tipe, 'user-agent': request.headers.get('user-agent') || '', referer: url.origin + url.pathname },
    });
    if (r.status !== 200) return gagal(502);
  } catch (e) { return gagal(502); }
  const ke = TERIMA_KASIH[url.pathname];
  return ke ? Response.redirect(url.origin + ke, 303) : new Response('OK', { headers: { 'cache-control': 'no-store' } });
}
