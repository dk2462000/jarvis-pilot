[← Bahasa](README.md) · [English](../../README.md)

# Jarvis Pilot · Panduan singkat

Jarvis Pilot adalah alternatif sumber terbuka eksperimental yang terinspirasi oleh [OpenAI Skydive](https://openai.com/index/meet-skydive/). Anda bisa mengendalikan desktop dengan suara atau teks.

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Di Mac, buka DMG dan seret Jarvis Pilot ke **Applications**. Di Windows, jalankan `Setup.exe`. Di Linux, pasang alat desktop yang diperlukan, ekstrak arsip, lalu jalankan `./jarvis-pilot`.
2. Untuk mencoba tanpa akun, pilih **Skip for now**, ketik `label Halo`, lalu tekan <kbd>Enter</kbd>. Sapaan akan muncul.
3. Di **Settings → Connection**, pilih ChatGPT atau masukkan kunci API.
4. Di **Permissions**, periksa **Desktop control** (**Accessibility** di Mac) dan **Screen capture**. **Microphone** khusus untuk perintah suara. Layanan cloud dapat menerima tangkapan layar dan audio.

Perintah multibahasa seperti `Gulir ke bawah` dan pilihan **Settings → Connection → Language** tersedia jika Anda [membangun dari kode sumber](../../README.md#build-from-source). Pemasang 0.6.0 belum menyertakannya. Dukungan bahasa untuk suara bergantung pada model.

> Pilih **Stop** untuk mengakhiri sesi. Jika pintasan global didukung, tekan <kbd>Esc</kbd> dua kali dalam sedetik untuk menghentikan tugas dan menyembunyikan bilah.
