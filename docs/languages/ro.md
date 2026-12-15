[← Limbi](README.md) · [English](../../README.md)

# Jarvis Pilot · Primii pași

Controlează calculatorul prin comenzi vocale sau scrise. Jarvis Pilot este o alternativă experimentală cu sursă deschisă, inspirată de [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. Pe Mac, deschide fișierul DMG și trage Jarvis Pilot în **Applications**. Pe Windows, rulează `Setup.exe`. Pe Linux, instalează instrumentele, dezarhivează fișierul și rulează `./jarvis-pilot`.
2. Pentru a încerca fără cont, alege **Skip for now**, scrie `label Salut` și apasă <kbd>Enter</kbd>. Vei vedea salutul pe ecran.
3. În **Settings → Connection** alege ChatGPT sau introdu o cheie API.
4. În **Permissions** verifică **Desktop control** (**Accessibility** pe Mac) și **Screen capture**. Activează **Microphone** doar pentru comenzi vocale. Serviciile cloud pot primi capturi de ecran și sunet.

Versiunea 0.6.0 încă nu include comenzi multilingve. [Compilează Jarvis Pilot din codul sursă](../../README.md#build-from-source), alege româna în **Settings → Connection → Language** și încearcă `Derulează în jos`. Recunoașterea vocală depinde de model.

> **Stop** încheie sesiunea. Dacă funcționează scurtăturile globale, apasă <kbd>Esc</kbd> de două ori într-o secundă pentru a ascunde și bara.
