# Exemplos práticos

Neste capítulo vamos combinar diferentes funcionalidades do readio para construir pequenos programas de consola.

## 1. Formulário de registo

Este exemplo utiliza `prompt()`, `input_int()` e `confirm()` para recolher e validar informações.

```rust
use readio::{confirm, input_int, prompt};

fn main() -> std::io::Result<()> {
    println!("=== Registo de utilizador ===");

    let nome = prompt("Nome: ")?;
    let idade = input_int("Idade: ")?;

    let confirmar = confirm("Confirmar registo? ")?;

    if confirmar {
        println!("\nRegisto concluído!");
        println!("Nome: {nome}");
        println!("Idade: {idade}");
    } else {
        println!("\nRegisto cancelado.");
    }

    Ok(())
}
```

## 2. Calculadora simples

Este exemplo utiliza `input_float()` para receber números decimais e realizar operações matemáticas.

```rust
use readio::input_float;

fn main() -> std::io::Result<()> {
    println!("=== Calculadora ===");

    let numero1 = input_float("Primeiro número: ")?;
    let numero2 = input_float("Segundo número: ")?;

    println!("\nSoma: {}", numero1 + numero2);
    println!("Subtracção: {}", numero1 - numero2);
    println!("Multiplicação: {}", numero1 * numero2);

    if numero2 != 0.0 {
        println!("Divisão: {}", numero1 / numero2);
    } else {
        println!("Não é possível dividir por zero.");
    }

    Ok(())
}
```

## 3. Mensagens coloridas

Utiliza as funções de formatação para apresentar mensagens com diferentes estilos.

```rust
use readio::terminal::{error, info, success, warning};

fn main() {
    println!("{}", success("Operação realizada com sucesso!"));
    println!("{}", error("Ocorreu um erro."));
    println!("{}", warning("Atenção: verifica os dados."));
    println!("{}", info("Sistema iniciado."));
}
```

## 4. Apresentar dados numa tabela

O componente `Table` permite organizar informações em linhas e colunas.

```rust
use readio::terminal::Table;

fn main() -> std::io::Result<()> {
    let mut tabela = Table::new();

    tabela.add_column("ID");
    tabela.add_column("Nome");
    tabela.add_column("Curso");

    tabela.add_row(["1", "Ana", "Informática"])?;
    tabela.add_row(["2", "Pedro", "Gestão"])?;
    tabela.add_row(["3", "Maria", "Informática"])?;

    tabela.print()?;

    Ok(())
}
```

## 5. Indicador de progresso

O `ProgressBar` permite acompanhar visualmente uma tarefa.

```rust
use readio::ProgressBar;
use std::{thread, time::Duration};

fn main() -> std::io::Result<()> {
    let mut barra = ProgressBar::new(100);

    barra.start()?;

    for _ in 0..10 {
        thread::sleep(Duration::from_millis(200));
        barra.inc(10)?;
    }

    barra.finish("Tarefa concluída!")?;

    Ok(())
}
```

## 6. Boas práticas

Ao desenvolver aplicações com readio, considera as seguintes recomendações:

- Utiliza `?` para propagar erros de entrada e saída.
- Escolhe a função de entrada adequada ao tipo de dado esperado.
- Aproveita as funções de validação para evitar código repetitivo.
- Utiliza mensagens claras para orientar o utilizador.
- Prefere `Spinner` e `ProgressBar` para indicar operações demoradas.
- Utiliza `Table` para apresentar dados organizados.
- Considera a compatibilidade do terminal com sequências ANSI e caracteres Unicode.

## Próximo capítulo

No próximo capítulo vamos apresentar a referência da API, com os módulos, funções, tipos e componentes disponibilizados pela biblioteca.