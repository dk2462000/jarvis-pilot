[← Idiomas](README.md) · [English](../../README.md)

# Jarvis Pilot · Primeiros passos

Controla o computador por voz ou texto. O Jarvis Pilot é uma alternativa experimental de código aberto inspirada no [OpenAI Skydive](https://openai.com/index/meet-skydive/).

[Jarvis Pilot](../../README.md) · [Linux / Omarchy](../linux.md) · [Local setup](../local.md)

1. No Mac, arrasta o Jarvis Pilot do DMG para **Applications**. No Windows, executa `Setup.exe`. No Linux, instala as ferramentas, descomprime o ficheiro e executa `./jarvis-pilot`.
2. Sem conta, escolhe **Skip for now**, escreve `label Olá` e prime <kbd>Enter</kbd>. Verás a saudação.
3. Em **Settings → Connection**, escolhe o ChatGPT ou introduz uma chave API.
4. Em **Permissions**, verifica **Desktop control** (**Accessibility** no Mac) e **Screen capture**. **Microphone** é opcional. Os serviços na nuvem podem receber capturas de ecrã e áudio.

A versão 0.6.0 não inclui comandos multilingues. [Compila o Jarvis Pilot a partir do código-fonte](../../README.md#build-from-source), escolhe português em **Settings → Connection → Language** e experimenta `Desloca para baixo`. O reconhecimento de voz depende do modelo.

> **Stop** termina a sessão. Com atalhos globais ativos, prime <kbd>Esc</kbd> duas vezes num segundo para ocultar também a barra.
