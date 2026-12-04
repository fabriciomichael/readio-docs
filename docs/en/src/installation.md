# Installation

## Requirements

Before using readio, make sure you have installed:

- **Rust:** version 1.85 or later.
- **Cargo:** Rust's package manager and build tool.

You can check your installed versions with:

```bash
rustc --version
cargo --version
```

## Adding readio to your project

Open your project's `Cargo.toml` file and add readio to the `[dependencies]` section:

```toml
[dependencies]
readio = "0.2.1"
```

Cargo will automatically download the library and its dependencies.

## Verifying the installation

Open `src/main.rs` and try the following example:

```rust
use readio::prompt;

fn main() -> std::io::Result<()> {
    let name = prompt("What is your name? ")?;

    println!("Hello, {}!", name);

    Ok(())
}
```

Run your project:

```bash
cargo run
```

If everything is configured correctly, you will be able to enter your name and receive a welcome message.

## Documentation and source code

- [Official GitHub repository](https://github.com/fabriciomichael/readio)
- [readio on crates.io](https://crates.io/crates/readio)

---

In the next chapter, we will explore the first steps with the library.