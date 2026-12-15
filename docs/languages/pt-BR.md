[← Idiomas](README.md) · [English](../../README.md)

# Jarvis Pilot · Primeiros passos

Controle o computador por voz ou texto. O Jarvis Pilot é uma alternativa experimental de código aberto inspirada no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. No Mac, arraste o Jarvis Pilot do DMG para **Applications**. No Windows, execute `Setup.exe`. No Linux, instale as ferramentas, extraia o arquivo e execute `./jarvis-pilot`.
2. Sem conta, selecione **Skip for now**, digite `label Olá` e pressione <kbd>Enter</kbd>. A saudação aparecerá.
3. Em **Settings → Connection**, escolha o ChatGPT ou insira sua chave API.
4. Em **Permissions**, confira **Desktop control** (**Accessibility** no Mac) e **Screen capture**. **Microphone** é opcional. Serviços na nuvem podem receber capturas de tela e áudio.

A versão 0.6.0 não inclui comandos multilíngues. [Compile o Jarvis Pilot a partir do código-fonte](../../README.md#build-from-source), escolha português do Brasil em **Settings → Connection → Language** e teste `Role para baixo`. O reconhecimento de voz depende do modelo.

> **Stop** encerra a sessão. Com atalhos globais, pressione <kbd>Esc</kbd> duas vezes num segundo para ocultar também a barra.
