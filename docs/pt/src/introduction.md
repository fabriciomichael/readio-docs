# Introdução

## O que é o readio?

**readio** é uma biblioteca leve desenvolvida em Rust para simplificar a leitura de dados e a interação com o terminal em aplicações de linha de comandos (CLI).

A biblioteca disponibiliza funções para receber e validar entradas do utilizador, apresentar mensagens formatadas e construir interfaces interactivas diretamente na consola.

O seu principal objectivo é reduzir código repetitivo e oferecer uma API simples, organizada e fácil de utilizar.

## Principais funcionalidades

### 1. Entrada de dados

O readio disponibiliza funções para:

- Ler texto introduzido pelo utilizador.
- Solicitar valores através de mensagens personalizadas.
- Converter entradas para diferentes tipos de dados.
- Ler números inteiros e decimais.
- Solicitar confirmações.

### 2. Formatação do terminal

É possível personalizar a apresentação de informações através de:

- Cores ANSI.
- Estilos de texto.
- Mensagens de sucesso, erro, aviso e informação.
- Posicionamento e movimentação do cursor.
- Controlo da apresentação do terminal.

### 3. Componentes interactivos

A biblioteca também disponibiliza componentes para desenvolver interfaces de consola:

- **Spinner:** indicador de operações em andamento.
- **ProgressBar:** representação visual do progresso.
- **Table:** apresentação de dados em tabelas.
- **Menu:** menus interactivos navegáveis pelo teclado.
- **Key:** identificação e leitura de teclas.

## Características

- **Leve:** sem dependências externas na versão actual.
- **Simples:** funções intuitivas e fáceis de utilizar.
- **Organizada:** funcionalidades separadas por módulos.
- **Multiplataforma:** suporte direccionado para Windows, Linux e macOS.
- **Open source:** disponibilizada sob a licença MIT.

## Tecnologias

O readio é desenvolvido utilizando:

- [Rust](https://www.rust-lang.org/) — linguagem de programação.
- [Cargo](https://doc.rust-lang.org/cargo/) — gestão de dependências e compilação.
- Sequências ANSI/VT — controlo e formatação do terminal.

## Repositório

O código-fonte está disponível no GitHub:

[github.com/fabriciomichael/readio](https://github.com/fabriciomichael/readio)

## Versão

A documentação corresponde à versão **0.2.1** da biblioteca.

---

**readio — Terminal I/O simples, leve e multiplataforma para Rust.**