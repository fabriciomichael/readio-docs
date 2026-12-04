# Instalação

## Requisitos

Antes de utilizar o readio, certifica-te de que tens instalado:

- **Rust:** versão 1.85 ou posterior.
- **Cargo:** gestor de pacotes e ferramenta de compilação do Rust.

Podes verificar as versões instaladas com:

```bash
rustc --version
cargo --version
```

## Adicionar ao projecto

No ficheiro `Cargo.toml` do teu projecto, adiciona o readio à secção `[dependencies]`:

```toml
[dependencies]
readio = "0.2.1"
```

O Cargo irá descarregar automaticamente a biblioteca e as suas dependências.

## Verificar a instalação

No ficheiro `src/main.rs`, experimenta:

```rust
use readio::prompt;

fn main() -> std::io::Result<()> {
    let nome = prompt("Qual é o teu nome? ")?;

    println!("Olá, {}!", nome);

    Ok(())
}
```

Executa o projecto:

```bash
cargo run
```

Se tudo estiver correctamente configurado, poderás introduzir o teu nome e receber uma mensagem de boas-vindas.

## Documentação e código-fonte

- [Repositório oficial no GitHub](https://github.com/fabriciomichael/readio)
- [readio no crates.io](https://crates.io/crates/readio)

---

No próximo capítulo, vamos explorar os primeiros passos com a biblioteca.
