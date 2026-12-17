# Nuptia Invitation

Katalog undangan pernikahan digital. Halaman utama (`index.html`) menampilkan daftar undangan; tiap undangan berdiri sendiri di `invitations/<slug>/`.

```
.
├── index.html            # katalog
├── invitations.js        # daftar undangan (edit di sini)
├── .nojekyll
└── invitations/
    └── sekar-tirta/
        └── index.html    # undangan (HTML + CSS + JS dalam satu file)
```

## Menambah undangan
1. Salin folder `invitations/sekar-tirta` menjadi `invitations/<slug-baru>`.
2. Edit isinya (nama, tanggal, `CONFIG` di bagian `<script>`).
3. Tambahkan satu objek di `invitations.js`.

## Nama tamu
Tambahkan `?to=Nama+Tamu` di akhir tautan, contoh:
`https://gatera-indonesia.github.io/nuptia-invitation/invitations/sekar-tirta/?to=Bapak+Budi+Santoso`
Katalog punya tombol untuk membuat tautan ini otomatis.

## GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)`.
