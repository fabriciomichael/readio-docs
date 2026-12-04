# API Reference

This chapter provides an overview of the public API exposed by `readio`.

## Input Module

The input functions are re-exported at the crate root, so they can be imported directly:

```rust
use readio::{confirm, input, input_float, input_int, input_parse, prompt};
```

| Function | Return type | Description |
|---|---|---|
| `input()` | `io::Result<String>` | Reads a line from standard input. |
| `prompt(message)` | `io::Result<String>` | Displays a message and reads user input. |
| `input_int(message)` | `io::Result<i64>` | Reads and validates an integer. |
| `input_float(message)` | `io::Result<f64>` | Reads and validates a finite floating-point number. |
| `input_parse<T>(message)` | `io::Result<T>` | Reads input and parses it into the specified type. |
| `confirm(message)` | `io::Result<bool>` | Reads a yes/no confirmation. |

## Terminal Module

The terminal module provides functions for colors, text styles, cursor control, screen management, and interactive components.

Most terminal functions and types are re-exported at the crate root:

```rust
use readio::{
    blue, bold, clear, cyan, dim, error, green, info,
    init_terminal, italic, magenta, red, reverse,
    strikethrough, success, underline, warning, white, yellow,
};
```

### Text styling

The `StyledText` type allows text to be displayed with ANSI styling.

```rust
use readio::{StyledText, red, bold};

let message = StyledText::new("Hello, readio")
    .color(red())
    .style(bold());

println!("{message}");
```

### Terminal control

Available functions include:

- Screen clearing: `clear`, `clear_line`, `clear_screen_from_cursor`, `clear_screen_to_cursor`.
- Cursor movement: `cursor_up`, `cursor_down`, `cursor_left`, `cursor_right`, `cursor_to`, `cursor_home`.
- Cursor visibility: `cursor_hide`, `cursor_show`, `cursor_blink`.
- Cursor state: `cursor_save`, `cursor_restore`, `cursor_reset`, `cursor_position`.
- Scrolling: `scroll_up`, `scroll_down`, `scroll_region`, `scroll_reset`.

Call `init_terminal()` when terminal initialization is required, particularly when using ANSI features on supported Windows terminals.

### Interactive components

Some component types are available through `readio::terminal`:

```rust
use readio::terminal::{
    Key, Menu, Table, TableAlignment,
};
```

The crate root also re-exports:

```rust
use readio::{
    ProgressBar, Spinner, SpinnerFrames, SpinnerSpeed,
};
```

These components provide:

- `Spinner`: animated terminal indicators.
- `ProgressBar`: visual progress tracking.
- `Table`: formatted terminal tables.
- `Menu`: interactive terminal menus.
- `Key`: keyboard input representation.

## Error Handling

Input functions return `std::io::Result`, allowing errors to be handled using Rust's standard error-handling mechanisms.

```rust
use readio::prompt;

fn main() -> std::io::Result<()> {
    let name = prompt("Enter your name: ")?;

    println!("Hello, {name}!");

    Ok(())
}
```

## Complete Documentation

For installation instructions, examples, and detailed explanations, see the other chapters of this documentation.

- [GitHub Repository](https://github.com/fabriciomichael/readio)
- [Crates.io](https://crates.io/crates/readio)