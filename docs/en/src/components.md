# Interactive Components

readio provides several components that help you build more dynamic and organized interfaces directly in the terminal.

In this chapter, we will explore:

- `Spinner`
- `ProgressBar`
- `Table`
- `Menu`
- `Key`

## 1. Spinner

The `Spinner` displays a visual activity indicator while an operation is running.

### Creating a Spinner

```rust
use readio::Spinner;

fn main() -> std::io::Result<()> {
    let mut spinner = Spinner::new("Processing...");

    spinner.start()?;

    for _ in 0..20 {
        std::thread::sleep(spinner.interval());
        spinner.tick()?;
    }

    spinner.finish("Operation completed!")?;

    Ok(())
}
```

### Animation frames

You can choose different character sets using `SpinnerFrames`:

| Frame set | Description |
|---|---|
| `Ascii` | Animation using ASCII characters. |
| `Dots` | Animation using dots. |
| `Line` | Animation using lines. |
| `Arrows` | Animation using arrows. |
| `Braille` | Animation using Braille characters. |

Example:

```rust
use readio::{Spinner, SpinnerFrames};

fn main() -> std::io::Result<()> {
    let mut spinner =
        Spinner::with_frames("Loading...", SpinnerFrames::Dots);

    spinner.start()?;
    spinner.tick()?;
    spinner.finish("Loading completed!")?;

    Ok(())
}
```

### Customizing the speed

The component provides three predefined speeds:

- `SpinnerSpeed::Slow` — 200 milliseconds.
- `SpinnerSpeed::Normal` — 100 milliseconds.
- `SpinnerSpeed::Fast` — 50 milliseconds.

You can also define a custom interval using `set_speed_ms()`.

```rust
use readio::{Spinner, SpinnerSpeed};

fn main() -> std::io::Result<()> {
    let mut spinner = Spinner::new("Processing...");

    spinner.set_speed(SpinnerSpeed::Fast);
    spinner.start()?;

    for _ in 0..10 {
        std::thread::sleep(spinner.interval());
        spinner.tick()?;
    }

    spinner.finish("Completed!")?;

    Ok(())
}
```

**Note:** `Spinner` does not create a background thread. Your application must call `tick()` to advance the animation.

## 2. ProgressBar

The `ProgressBar` visually represents the progress of an operation.

### Creating a progress bar

```rust
use readio::ProgressBar;

fn main() -> std::io::Result<()> {
    let mut progress = ProgressBar::new(100);

    progress.start()?;

    for _ in 0..10 {
        std::thread::sleep(std::time::Duration::from_millis(200));
        progress.inc(10)?;
    }

    progress.finish("Process completed!")?;

    Ok(())
}
```

### Setting a custom width

The default bar width is 20 characters. You can customize it using `with_width()`.

```rust
use readio::ProgressBar;

fn main() -> std::io::Result<()> {
    let mut progress = ProgressBar::with_width(100, 40);

    progress.start()?;
    progress.inc(50)?;
    progress.finish("Completed!")?;

    Ok(())
}
```

### Controlling progress

The main methods include:

| Method | Description |
|---|---|
| `start()` | Starts the bar at 0%. |
| `inc(value)` | Increments the progress. |
| `set(value)` | Sets the current progress. |
| `percentage()` | Returns the current percentage. |
| `set_width(value)` | Changes the bar width. |
| `width()` | Returns the configured width. |
| `finish(message)` | Finishes the bar and displays a message. |

Values greater than the total are automatically limited to the maximum value.

## 3. Table

The `Table` component allows you to organize and display information in console tables.

### Creating a table

```rust
use readio::terminal::Table;

fn main() -> std::io::Result<()> {
    let mut table = Table::new();

    table.add_column("ID");
    table.add_column("Name");
    table.add_column("Grade");

    table.add_row(["1", "John", "15"])?;
    table.add_row(["2", "Mary", "18"])?;
    table.add_row(["3", "Peter", "16"])?;

    table.print()?;

    Ok(())
}
```

### Column alignment

readio provides three alignment options through `TableAlignment`:

- `Left` — left alignment.
- `Center` — center alignment.
- `Right` — right alignment.

Example:

```rust
use readio::terminal::{Table, TableAlignment};

fn main() -> std::io::Result<()> {
    let mut table = Table::new();

    table.add_column("Name");
    table.add_column("Grade");

    table.add_row(["John", "15"])?;
    table.add_row(["Mary", "18"])?;

    table.set_alignment(0, TableAlignment::Center)?;
    table.set_alignment(1, TableAlignment::Right)?;

    table.print()?;

    Ok(())
}
```

By default, columns use left alignment. Numeric values are automatically aligned to the right.

**Important:** each row must contain exactly the same number of values as the table has columns. Otherwise, `add_row()` returns an error.

## 4. Menu

The `Menu` component allows you to create interactive menus that can be navigated using the keyboard.

### Creating a menu

```rust
use readio::terminal::Menu;

fn main() -> std::io::Result<()> {
    let mut menu = Menu::new("Main menu");

    menu.add_item("Start");
    menu.add_item("Settings");
    menu.add_item("Exit");

    menu.print()?;

    Ok(())
}
```

### Navigating and selecting options

The `interact()` method allows you to navigate the menu using the arrow keys.

```rust
use readio::terminal::Menu;

fn main() -> std::io::Result<()> {
    let mut menu = Menu::new("Choose an option:");

    menu.add_item("Start");
    menu.add_item("Settings");
    menu.add_item("Exit");

    match menu.interact()? {
        Some(index) => {
            println!("Selected option: {}", index + 1);
        }
        None => {
            println!("Menu cancelled.");
        }
    }

    Ok(())
}
```

Available controls:

- **Up Arrow:** previous option.
- **Down Arrow:** next option.
- **Home:** first option.
- **End:** last option.
- **Page Up:** first option.
- **Page Down:** last option.
- **Enter:** confirms the selection.
- **Escape:** cancels the menu.

The `interact()` method returns `Some(index)` when an option is selected or `None` when the menu is cancelled.

## 5. Key

The `key` module allows you to identify and interpret keys pressed in the terminal.

### Key types

The `Key` enum represents the following events:

| Variant | Description |
|---|---|
| `Up` | Up arrow key. |
| `Down` | Down arrow key. |
| `Left` | Left arrow key. |
| `Right` | Right arrow key. |
| `Home` | Home key. |
| `End` | End key. |
| `PageUp` | Page Up key. |
| `PageDown` | Page Down key. |
| `Enter` | Enter key. |
| `Escape` | Escape key. |
| `Other(char)` | Any other character. |

### Reading a key

The `read_key()` function waits for a key press and returns the corresponding value.

```rust
use readio::terminal::{Key, read_key};

fn main() -> std::io::Result<()> {
    println!("Press a key:");

    match read_key()? {
        Key::Up => println!("Up arrow"),
        Key::Down => println!("Down arrow"),
        Key::Enter => println!("Enter pressed"),
        Key::Escape => println!("Escape pressed"),
        Key::Other(character) => {
            println!("Character: {character}");
        }
        _ => println!("Another key was pressed"),
    }

    Ok(())
}
```

## 6. Component summary

| Component | Purpose |
|---|---|
| `Spinner` | Visual activity indicator. |
| `ProgressBar` | Progress tracking. |
| `Table` | Structured data presentation. |
| `Menu` | Interactive option navigation. |
| `Key` | Keyboard input identification and reading. |

## Next chapter

In the next chapter, we will present practical examples that combine different readio features to build command-line applications.