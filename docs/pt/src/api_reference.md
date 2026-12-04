# Referência da API

Esta página apresenta uma visão geral da API pública do **readio 0.2.1**.

A biblioteca está organizada em dois módulos principais:

- `input` — leitura e validação de dados.
- `terminal` — formatação, controlo do terminal e componentes interactivos.

## 1. Módulo input

O módulo `input` disponibiliza funções para receber e converter dados introduzidos pelo utilizador.

| Função | Tipo de retorno | Descrição |
|---|---|---|
| `input()` | `io::Result<String>` | Lê uma linha de texto. |
| `prompt(mensagem)` | `io::Result<String>` | Apresenta uma mensagem e lê texto. |
| `input_int(mensagem)` | `io::Result<i64>` | Lê um número inteiro. |
| `input_float(mensagem)` | `io::Result<f64>` | Lê um número decimal finito. |
| `input_parse<T>(mensagem)` | `io::Result<T>` | Converte a entrada para um tipo específico. |
| `confirm(mensagem)` | `io::Result<bool>` | Solicita uma confirmação. |

### Importar as funções

```rust
use readio::{
    confirm,
    input,
    input_float,
    input_int,
    input_parse,
    prompt,
};
```

## 2. Módulo terminal

O módulo `terminal` reúne funcionalidades de formatação, controlo do cursor, limpeza do ecrã e componentes interactivos.

### 2.1. Cores

| Função | Descrição |
|---|---|
| `red()` | Texto vermelho. |
| `green()` | Texto verde. |
| `yellow()` | Texto amarelo. |
| `blue()` | Texto azul. |
| `cyan()` | Texto ciano. |
| `magenta()` | Texto magenta. |
| `white()` | Texto branco. |

### 2.2. Estilos

| Função | Descrição |
|---|---|
| `bold()` | Negrito. |
| `dim()` | Texto atenuado. |
| `italic()` | Itálico. |
| `underline()` | Sublinhado. |
| `reverse()` | Inversão de cores. |
| `strikethrough()` | Texto riscado. |

### 2.3. Mensagens de estado

| Função | Descrição |
|---|---|
| `success()` | Mensagem de sucesso. |
| `error()` | Mensagem de erro. |
| `warning()` | Mensagem de aviso. |
| `info()` | Mensagem informativa. |

### 2.4. Controlo do terminal

| Função | Descrição |
|---|---|
| `init_terminal()` | Inicializa o suporte do terminal. |
| `clear()` | Limpa o ecrã. |
| `clear_line()` | Limpa a linha actual. |
| `clear_line_from_cursor()` | Limpa a partir do cursor até ao fim da linha. |
| `clear_line_to_cursor()` | Limpa desde o início da linha até ao cursor. |
| `clear_screen_from_cursor()` | Limpa desde o cursor até ao fim do ecrã. |
| `clear_screen_to_cursor()` | Limpa desde o início do ecrã até ao cursor. |

### 2.5. Controlo do cursor

| Função | Descrição |
|---|---|
| `cursor_home()` | Posiciona o cursor no início. |
| `cursor_to(row, column)` | Posiciona o cursor numa coordenada. |
| `cursor_up()` | Move o cursor para cima. |
| `cursor_down()` | Move o cursor para baixo. |
| `cursor_left()` | Move o cursor para a esquerda. |
| `cursor_right()` | Move o cursor para a direita. |
| `cursor_hide()` | Oculta o cursor. |
| `cursor_show()` | Mostra o cursor. |
| `cursor_blink()` | Controla o piscar do cursor. |
| `cursor_save()` | Guarda a posição do cursor. |
| `cursor_restore()` | Recupera a posição guardada. |
| `cursor_reset()` | Reinicia o estado do cursor. |
| `cursor_position()` | Consulta a posição actual do cursor. |

**Nota:** `cursor_to()` utiliza coordenadas baseadas em 1.

### 2.6. Controlo de scroll

| Função | Descrição |
|---|---|
| `scroll_up()` | Desloca o conteúdo para cima. |
| `scroll_down()` | Desloca o conteúdo para baixo. |
| `scroll_region()` | Define uma região de scroll. |
| `scroll_reset()` | Reinicia a região de scroll. |

## 3. Tipos e componentes

Os seguintes tipos estão disponíveis no módulo `terminal`:

| Tipo | Descrição |
|---|---|
| `StyledText` | Texto com formatação ANSI. |
| `Spinner` | Indicador de actividade. |
| `SpinnerFrames` | Conjuntos de animação do Spinner. |
| `SpinnerSpeed` | Velocidades predefinidas do Spinner. |
| `ProgressBar` | Barra de progresso. |
| `Table` | Tabela para apresentação de dados. |
| `TableAlignment` | Opções de alinhamento das colunas. |
| `Menu` | Menu interactivo. |
| `Key` | Representação de teclas. |

A função `read_key()` permite ler uma tecla pressionada no terminal.

### Importar os componentes

```rust
use readio::{
    ProgressBar,
    Spinner,
    SpinnerFrames,
    SpinnerSpeed,
    StyledText,
};

use readio::terminal::{
    Key,
    Menu,
    Table,
    TableAlignment,
    read_key,
};
```

## 4. Estrutura dos módulos

A organização geral da API é a seguinte:

```text
readio
│
├── input
│   ├── input
│   ├── prompt
│   ├── input_int
│   ├── input_float
│   ├── input_parse
│   └── confirm
│
└── terminal
    ├── styled_text
    ├── spinner
    ├── progress_bar
    ├── table
    ├── menu
    ├── key
    ├── key_windows
    ├── key_linux
    └── key_macos
```

A estrutura apresenta os principais módulos e componentes da biblioteca.

## 5. Importação da API

Podes importar as funções reexportadas directamente da raiz do crate:

```rust
use readio::{
    confirm,
    input,
    input_float,
    input_int,
    input_parse,
    prompt,
    ProgressBar,
    Spinner,
    SpinnerFrames,
    SpinnerSpeed,
    StyledText,
};
```

Para os componentes disponíveis através do módulo `terminal`, utiliza:

```rust
use readio::terminal::{
    Key,
    Menu,
    Table,
    TableAlignment,
    read_key,
};
```

## 6. Informações do projecto

| Propriedade | Valor |
|---|---|
| Nome | `readio` |
| Versão documentada | `0.2.1` |
| Linguagem | Rust |
| Edition | `2024` |
| Licença | MIT |
| Dependências externas | Nenhuma |

### Recursos oficiais

- [Repositório GitHub](https://github.com/fabriciomichael/readio)
- [readio no crates.io](https://crates.io/crates/readio)
- [Documentação do Rust](https://doc.rust-lang.org/)

---

**readio — Terminal I/O simples, leve e multiplataforma para Rust.**