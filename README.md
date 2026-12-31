# nitourinc.com

Official website of Nitour Indo Inc. Static HTML, no build step.
Deployed automatically by Netlify from the `main` branch (publish directory: `.`).

## Verifikasi surat (`/legalitation`)
Setiap surat punya satu file `legaldata/<kode>.json`, dan QR-nya mengarah ke `https://nitourinc.com/legalitation/<kode>`.
`status`: `draft`, `active`, atau `revoked`. Tanggal ditulis `YYYY-MM-DD`. Surat baru tampil berlaku jika statusnya `active`
serta `number`, `issued`, `validFrom`, dan `validTo` sudah terisi. Repo ini publik: jangan masukkan NIK atau data pribadi.
`validity` adalah keterangan masa berlaku yang ditampilkan, misalnya "1 tahun sejak tanggal ditandatangani". Isi juga `validTo`, karena status habis berlaku dihitung dari sana.

## Hosting di Cloudflare Pages (cabang `cloudflare`)
Tanpa build command, output directory `/`. `functions/_middleware.js` meneruskan kiriman tiga formulir ke Netlify Forms,
jadi proyek Netlify jangan dihapus selama formulir masih memakainya. `_routes.json` membatasi function ke alamat formulir saja.
