# Primeiros passos

Neste capítulo, vamos criar um pequeno programa para conhecer a utilização básica do readio.

## 1. Criar um projecto Rust

Se ainda não tens um projecto, cria um novo com:

```bash
cargo new meu-projecto
cd meu-projecto
```

## 2. Adicionar o readio

No ficheiro `Cargo.toml`, adiciona:

```toml
[dependencies]
readio = "0.2.1"
```

## 3. Primeiro programa

Abre o ficheiro `src/main.rs` e adiciona:

```rust
use readio::{confirm, input_int, prompt};

fn main() -> std::io::Result<()> {
    let nome = prompt("Qual é o teu nome? ")?;

    let idade = input_int("Qual é a tua idade? ")?;

    let continuar = confirm("Queres continuar? ")?;

    println!("\n--- Resultado ---");
    println!("Nome: {nome}");
    println!("Idade: {idade}");
    println!("Continuar: {continuar}");

    Ok(())
}
```

## 4. Executar o programa

No terminal, executa:

```bash
cargo run
```

O programa irá solicitar o nome, a idade e uma confirmação antes de apresentar os resultados.

## 5. Compreender o código

Neste exemplo utilizámos três funções:

- `prompt()`: apresenta uma mensagem e lê texto.
- `input_int()`: solicita e valida um número inteiro.
- `confirm()`: solicita uma resposta afirmativa ou negativa.

Todas estas funções devolvem `io::Result`, permitindo tratar possíveis erros de entrada e saída.

## Próximo capítulo

No próximo capítulo, vamos explorar as funções de entrada de dados disponibilizadas pelo readio.