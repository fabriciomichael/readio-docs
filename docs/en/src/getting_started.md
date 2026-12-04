# Getting Started

In this chapter, we will create a small program to learn the basic usage of readio.

## 1. Creating a Rust project

If you don't already have a project, create one using:

```bash
cargo new my-project
cd my-project
```

## 2. Adding readio

Open your `Cargo.toml` file and add:

```toml
[dependencies]
readio = "0.2.1"
```

## 3. Your first program

Open `src/main.rs` and add:

```rust
use readio::{confirm, input_int, prompt};

fn main() -> std::io::Result<()> {
    let name = prompt("What is your name? ")?;

    let age = input_int("How old are you? ")?;

    let continue_program = confirm("Do you want to continue? ")?;

    println!("\n--- Results ---");
    println!("Name: {name}");
    println!("Age: {age}");
    println!("Continue: {continue_program}");

    Ok(())
}
```

## 4. Running the program

In your terminal, run:

```bash
cargo run
```

The program will ask for your name, age, and confirmation before displaying the results.

## 5. Understanding the code

In this example, we used three functions:

- `prompt()`: displays a message and reads text.
- `input_int()`: requests and validates an integer.
- `confirm()`: requests an affirmative or negative answer.

All these functions return `io::Result`, allowing you to handle potential input and output errors.

## Next chapter

In the next chapter, we will explore the input functions provided by readio.