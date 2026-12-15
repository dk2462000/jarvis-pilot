[← Bahasa](README.md) · [English](../../README.md)

# Jarvis Pilot · Panduan ringkas

Jarvis Pilot ialah alternatif sumber terbuka pada peringkat percubaan yang diilhamkan oleh [OpenAI Skydive](https://openai.com/index/meet-skydive/). Kawal desktop melalui suara atau teks.

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Pada Mac, buka DMG dan seret Jarvis Pilot ke **Applications**. Pada Windows, jalankan `Setup.exe`. Pada Linux, pasang alat desktop yang diperlukan, ekstrak arkib dan jalankan `./jarvis-pilot`.
2. Untuk mencuba tanpa akaun, pilih **Skip for now**, taip `label Helo` dan tekan <kbd>Enter</kbd>. Sapaan akan muncul.
3. Di **Settings → Connection**, pilih ChatGPT atau masukkan kunci API.
4. Di **Permissions**, semak **Desktop control** (**Accessibility** pada Mac) dan **Screen capture**. **Microphone** hanya untuk arahan suara. Perkhidmatan awan mungkin menerima imej skrin dan audio.

Untuk arahan berbilang bahasa seperti `Tatal ke bawah` dan pilihan **Settings → Connection → Language**, [bina aplikasi daripada kod sumber](../../README.md#build-from-source). Pemasang 0.6.0 belum menyertakannya. Sokongan bahasa untuk suara bergantung pada model.

> Pilih **Stop** untuk menamatkan sesi. Jika pintasan global disokong, tekan <kbd>Esc</kbd> dua kali dalam sesaat untuk menghentikan tugas dan menyembunyikan bar.
