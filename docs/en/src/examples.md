# Practical Examples

In this chapter, we will combine different readio features to build small console applications.

## 1. User registration form

This example uses `prompt()`, `input_int()`, and `confirm()` to collect and validate information.

```rust id="e6x8fr"
use readio::{confirm, input_int, prompt};

fn main() -> std::io::Result<()> {
    println!("=== User Registration ===");

    let name = prompt("Name: ")?;
    let age = input_int("Age: ")?;

    let confirm_registration = confirm("Confirm registration? ")?;

    if confirm_registration {
        println!("\nRegistration completed!");
        println!("Name: {name}");
        println!("Age: {age}");
    } else {
        println!("\nRegistration cancelled.");
    }

    Ok(())
}
```

## 2. Simple calculator

This example uses `input_float()` to read floating-point numbers and perform mathematical operations.

```rust id="f5d7ac"
use readio::input_float;

fn main() -> std::io::Result<()> {
    println!("=== Calculator ===");

    let number1 = input_float("First number: ")?;
    let number2 = input_float("Second number: ")?;

    println!("\nAddition: {}", number1 + number2);
    println!("Subtraction: {}", number1 - number2);
    println!("Multiplication: {}", number1 * number2);

    if number2 != 0.0 {
        println!("Division: {}", number1 / number2);
    } else {
        println!("Division by zero is not allowed.");
    }

    Ok(())
}
```

## 3. Colored messages

Use formatting functions to display messages with different styles.

```rust id="f6t8ac"
use readio::terminal::{error, info, success, warning};

fn main() {
    println!("{}", success("Operation completed successfully!"));
    println!("{}", error("An error occurred."));
    println!("{}", warning("Warning: check the provided data."));
    println!("{}", info("System initialized."));
}
```

## 4. Displaying data in a table

The `Table` component allows you to organize information into rows and columns.

```rust id="g7u9bd"
use readio::terminal::Table;

fn main() -> std::io::Result<()> {
    let mut table = Table::new();

    table.add_column("ID");
    table.add_column("Name");
    table.add_column("Course");

    table.add_row(["1", "Anna", "Computer Science"])?;
    table.add_row(["2", "Peter", "Management"])?;
    table.add_row(["3", "Mary", "Computer Science"])?;

    table.print()?;

    Ok(())
}
```

## 5. Progress indicator

The `ProgressBar` component allows you to visually track a task.

```rust id="h8v0ce"
use readio::ProgressBar;
use std::{thread, time::Duration};

fn main() -> std::io::Result<()> {
    let mut progress = ProgressBar::new(100);

    progress.start()?;

    for _ in 0..10 {
        thread::sleep(Duration::from_millis(200));
        progress.inc(10)?;
    }

    progress.finish("Task completed!")?;

    Ok(())
}
```

## 6. Best practices

When developing applications with readio, consider the following recommendations:

- Use `?` to propagate input and output errors.
- Choose the appropriate input function for the expected data type.
- Use validation functions to avoid repetitive code.
- Provide clear messages to guide users.
- Prefer `Spinner` and `ProgressBar` for long-running operations.
- Use `Table` to display organized data.
- Consider terminal compatibility with ANSI sequences and Unicode characters.

## Next chapter

In the next chapter, we will present the API reference, including the modules, functions, types, and components provided by the library.