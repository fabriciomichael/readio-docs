# Introduction

## What is readio?

**readio** is a lightweight Rust library designed to simplify input handling and terminal interaction in command-line applications (CLI).

The library provides functions for reading and validating user input, displaying formatted messages, and building interactive console interfaces.

Its main goal is to reduce repetitive code and provide a simple, organized, and easy-to-use API.

## Main Features

### 1. User Input

readio provides functions to:

- Read text entered by the user.
- Request values using custom prompts.
- Parse input into different data types.
- Read integers and floating-point numbers.
- Request confirmations.

### 2. Terminal Formatting

You can customize terminal output using:

- ANSI colors.
- Text styles.
- Success, error, warning, and information messages.
- Cursor positioning and movement.
- Terminal display controls.

### 3. Interactive Components

The library also provides components for building console interfaces:

- **Spinner:** activity indicator for ongoing operations.
- **ProgressBar:** visual representation of progress.
- **Table:** structured data presentation.
- **Menu:** keyboard-navigable interactive menus.
- **Key:** keyboard input identification and reading.

## Characteristics

- **Lightweight:** no external dependencies in the current version.
- **Simple:** intuitive and easy-to-use functions.
- **Organized:** features separated into modules.
- **Cross-platform:** support for Windows, Linux, and macOS.
- **Open source:** distributed under the MIT license.

## Technologies

readio is developed using:

- [Rust](https://www.rust-lang.org/) — programming language.
- [Cargo](https://doc.rust-lang.org/cargo/) — package manager and build tool.
- ANSI/VT sequences — terminal formatting and control.

## Repository

The source code is available on GitHub:

[github.com/fabriciomichael/readio](https://github.com/fabriciomichael/readio)

## Version

This documentation corresponds to library version **0.2.1**.

---

**readio — Simple, lightweight, cross-platform Terminal I/O for Rust.**