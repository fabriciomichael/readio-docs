# Input

The `input` module provides functions for reading user input, converting values, and validating console entries.

All main functions return `std::io::Result`, allowing you to handle input and output errors.

## 1. Reading text

The `input()` function reads a line of text entered by the user.

```rust id="e0s9wv"
use readio::input;

fn main() -> std::io::Result<()> {
    println!("Enter your name:");

    let name = input()?;

    println!("Hello, {name}!");

    Ok(())
}
```

## 2. Displaying a custom prompt

The `prompt()` function displays a message before waiting for user input.

```rust id="8f9x7w"
use readio::prompt;

fn main() -> std::io::Result<()> {
    let name = prompt("What is your name? ")?;

    println!("Hello, {name}!");

    Ok(())
}
```

## 3. Reading integers

The `input_int()` function requests an integer of type `i64`.

If the user enters an invalid value, the function asks for input again.

```rust id="i5n6wc"
use readio::input_int;

fn main() -> std::io::Result<()> {
    let age = input_int("How old are you? ")?;

    println!("Age: {age}");

    Ok(())
}
```

## 4. Reading floating-point numbers

The `input_float()` function reads floating-point numbers of type `f64`.

The function requests input again when the value is invalid or not finite.

```rust id="a1b5zx"
use readio::input_float;

fn main() -> std::io::Result<()> {
    let height = input_float("Enter your height: ")?;

    println!("Height: {height}");

    Ok(())
}
```

## 5. Parsing input into other types

The `input_parse()` function allows you to convert input into any type that implements `FromStr`.

```rust id="b5c8n2"
use readio::input_parse;

fn main() -> std::io::Result<()> {
    let number: u32 = input_parse("Enter a number: ")?;

    println!("Number: {number}");

    Ok(())
}
```

If parsing fails, the function asks the user to enter a valid value again.

## 6. Requesting confirmations

The `confirm()` function requests an affirmative or negative answer and returns a boolean value.

Accepted answers:

- Affirmative: `s`, `sim`, `y`, `yes`.
- Negative: `n`, `nao`, `não`, `no`.

```rust id="k4m9qp"
use readio::confirm;

fn main() -> std::io::Result<()> {
    let continue_program = confirm("Do you want to continue? ")?;

    if continue_program {
        println!("Let's continue!");
    } else {
        println!("Operation cancelled.");
    }

    Ok(())
}
```

The function asks again when it receives an invalid answer.

## 7. Function summary

| Function | Return type | Description |
|---|---|---|
| `input()` | `io::Result<String>` | Reads text. |
| `prompt()` | `io::Result<String>` | Displays a prompt and reads text. |
| `input_int()` | `io::Result<i64>` | Reads an integer. |
| `input_float()` | `io::Result<f64>` | Reads a finite floating-point number. |
| `input_parse<T>()` | `io::Result<T>` | Parses input into a specified type. |
| `confirm()` | `io::Result<bool>` | Requests confirmation. |

## Next chapter

In the next chapter, we will explore readio's terminal formatting and control features.