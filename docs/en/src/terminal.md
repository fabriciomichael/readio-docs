# Terminal Features

The `terminal` module provides tools for customizing text output and controlling different aspects of the terminal.

## 1. Text colors

readio allows you to display text using different ANSI colors.

Available colors:

- `red()`
- `green()`
- `yellow()`
- `blue()`
- `cyan()`
- `magenta()`
- `white()`

Example:

```rust
use readio::terminal::{blue, cyan, green, red, yellow};

fn main() {
    println!("{}", red("Red message"));
    println!("{}", green("Green message"));
    println!("{}", yellow("Yellow message"));
    println!("{}", blue("Blue message"));
    println!("{}", cyan("Cyan message"));
}
```

## 2. Text styles

You can also apply styles to highlight information:

- `bold()` — bold text.
- `dim()` — dimmed text.
- `italic()` — italic text.
- `underline()` — underlined text.
- `reverse()` — reverses foreground and background colors.
- `strikethrough()` — strikethrough text.

Example:

```rust
use readio::terminal::{bold, italic, strikethrough, underline};

fn main() {
    println!("{}", bold("Bold text"));
    println!("{}", italic("Italic text"));
    println!("{}", underline("Underlined text"));
    println!("{}", strikethrough("Strikethrough text"));
}
```

## 3. Status messages

readio provides functions for displaying messages with different statuses:

```rust
use readio::terminal::{error, info, success, warning};

fn main() {
    println!("{}", success("Operation completed!"));
    println!("{}", error("An error occurred."));
    println!("{}", warning("Warning!"));
    println!("{}", info("Important information."));
}
```

## 4. StyledText

`StyledText` allows you to combine text with ANSI formatting codes.

```rust
use readio::terminal::StyledText;

fn main() {
    let message = StyledText::new("Hello, readio!")
        .bold()
        .green();

    println!("{message}");
}
```

## 5. Terminal initialization

The `init_terminal()` function initializes the support required for terminal features, including ANSI sequence processing in compatible environments.

```rust
use readio::terminal::init_terminal;

fn main() -> std::io::Result<()> {
    init_terminal()?;

    println!("Terminal initialized!");

    Ok(())
}
```

## 6. Clearing the terminal

readio provides functions for clearing the screen and terminal lines:

- `clear()` — clears the screen and moves the cursor to the beginning.
- `clear_line()` — clears the current line.
- `clear_line_from_cursor()` — clears from the current cursor position to the end of the line.
- `clear_line_to_cursor()` — clears from the beginning of the line to the current cursor position.
- `clear_screen_from_cursor()` — clears from the current cursor position to the end of the screen.
- `clear_screen_to_cursor()` — clears from the beginning of the screen to the current cursor position.

Example:

```rust
use readio::terminal::{clear, clear_line};

fn main() {
    let _ = clear();

    println!("Screen cleared!");

    let _ = clear_line();
}
```

## 7. Cursor control

You can move, hide, show, and save the cursor position.

Available functions include:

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

The `cursor_to()` function uses 1-based coordinates.

Example:

```rust
use readio::terminal::{cursor_hide, cursor_show, cursor_to};

fn main() {
    let _ = cursor_hide();

    let _ = cursor_to(5, 1);
    println!("Text on line 5");

    let _ = cursor_show();
}
```

## 8. Scroll control

The module also provides functions for controlling terminal scrolling:

- `scroll_up()`
- `scroll_down()`
- `scroll_region()`
- `scroll_reset()`

These functions allow you to control the scrolling behavior of the terminal region.

## Next chapter

In the next chapter, we will explore readio's interactive components: Spinner, ProgressBar, Table, Menu, and Key.