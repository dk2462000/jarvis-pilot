[← Idiomas](README.md) · [English](../../README.md)

# Jarvis Pilot · Primeros pasos

Controla el escritorio por voz o por escrito. Jarvis Pilot es una alternativa experimental de código abierto inspirada en [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. En Mac, arrastra Jarvis Pilot del DMG a **Applications**. En Windows, ejecuta `Setup.exe`. En Linux, instala las herramientas, descomprime el archivo y ejecuta `./jarvis-pilot`.
2. Sin cuenta, elige **Skip for now**, escribe `label Hola` y pulsa <kbd>Enter</kbd>. Verás el saludo.
3. En **Settings → Connection**, elige ChatGPT o introduce tu clave API.
4. En **Permissions**, revisa **Desktop control** (**Accessibility** en Mac) y **Screen capture**. **Microphone** es opcional. Los servicios en la nube pueden recibir capturas de pantalla y audio.

La versión 0.6.0 aún no incluye comandos multilingües. [Compila Jarvis Pilot desde el código fuente](../../README.md#build-from-source), selecciona español en **Settings → Connection → Language** y prueba `Desplázate hacia abajo`. El reconocimiento de voz depende del modelo.

> **Stop** termina la sesión. Con atajos globales, dos pulsaciones de <kbd>Esc</kbd> en un segundo también ocultan la barra.
