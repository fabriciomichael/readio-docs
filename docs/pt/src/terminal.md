# Funcionalidades do terminal

O módulo `terminal` disponibiliza ferramentas para personalizar a apresentação de texto e controlar diferentes aspectos do terminal.

## 1. Cores de texto

O readio permite apresentar texto com diferentes cores ANSI.

Cores disponíveis:

- `red()`
- `green()`
- `yellow()`
- `blue()`
- `cyan()`
- `magenta()`
- `white()`

Exemplo:

```rust
use readio::terminal::{blue, cyan, green, red, yellow};

fn main() {
    println!("{}", red("Mensagem vermelha"));
    println!("{}", green("Mensagem verde"));
    println!("{}", yellow("Mensagem amarela"));
    println!("{}", blue("Mensagem azul"));
    println!("{}", cyan("Mensagem ciano"));
}
```

## 2. Estilos de texto

Também é possível aplicar estilos para destacar informações:

- `bold()` — negrito.
- `dim()` — texto atenuado.
- `italic()` — itálico.
- `underline()` — sublinhado.
- `reverse()` — inverte as cores de primeiro plano e fundo.
- `strikethrough()` — texto riscado.

Exemplo:

```rust
use readio::terminal::{bold, italic, strikethrough, underline};

fn main() {
    println!("{}", bold("Texto em negrito"));
    println!("{}", italic("Texto em itálico"));
    println!("{}", underline("Texto sublinhado"));
    println!("{}", strikethrough("Texto riscado"));
}
```

## 3. Mensagens de estado

O readio disponibiliza funções para apresentar mensagens de diferentes estados:

```rust
use readio::terminal::{error, info, success, warning};

fn main() {
    println!("{}", success("Operação concluída!"));
    println!("{}", error("Ocorreu um erro."));
    println!("{}", warning("Atenção!"));
    println!("{}", info("Informação importante."));
}
```

## 4. StyledText

`StyledText` permite combinar texto com códigos de formatação ANSI.

```rust
use readio::terminal::StyledText;

fn main() {
    let mensagem = StyledText::new("Olá, readio!")
        .bold()
        .green();

    println!("{mensagem}");
}
```

## 5. Inicialização do terminal

A função `init_terminal()` inicializa o suporte necessário para funcionalidades de terminal, incluindo o processamento de sequências ANSI em ambientes compatíveis.

```rust
use readio::terminal::init_terminal;

fn main() -> std::io::Result<()> {
    init_terminal()?;

    println!("Terminal inicializado!");

    Ok(())
}
```

## 6. Limpeza do terminal

O readio disponibiliza funções para limpar o ecrã e linhas:

- `clear()` — limpa o ecrã e posiciona o cursor no início.
- `clear_line()` — limpa a linha actual.
- `clear_line_from_cursor()` — limpa desde a posição actual do cursor até ao fim da linha.
- `clear_line_to_cursor()` — limpa desde o início da linha até à posição actual.
- `clear_screen_from_cursor()` — limpa desde a posição actual até ao fim do ecrã.
- `clear_screen_to_cursor()` — limpa desde o início do ecrã até à posição actual.

Exemplo:

```rust
use readio::terminal::{clear, clear_line};

fn main() {
    let _ = clear();

    println!("Ecrã limpo!");

    let _ = clear_line();
}
```

## 7. Controlo do cursor

É possível movimentar, ocultar, mostrar e guardar a posição do cursor.

Entre as funções disponíveis estão:

- `cursor_home()`
- `cursor_to(row, column)`
- `cursor_up()`
- `cursor_down()`
- `cursor_left()`
- `cursor_right()`
- `cursor_hide()`
- `cursor_show()`
- `cursor_save()`
- `cursor_restore()`
- `cursor_reset()`
- `cursor_blink()`
- `cursor_position()`

A função `cursor_to()` utiliza coordenadas baseadas em 1.

Exemplo:

```rust
use readio::terminal::{cursor_hide, cursor_show, cursor_to};

fn main() {
    let _ = cursor_hide();

    let _ =  cursor_to(5, 1);
    println!("Texto na linha 5");

    let _ = cursor_show();
}
```

## 8. Controlo de scroll

O módulo também disponibiliza funções para controlar o deslocamento do conteúdo:

- `scroll_up()`
- `scroll_down()`
- `scroll_region()`
- `scroll_reset()`

Estas funções permitem controlar o comportamento da região de scroll do terminal.

## Próximo capítulo

No próximo capítulo, vamos explorar os componentes interactivos do readio: Spinner, ProgressBar, Table, Menu e Key.