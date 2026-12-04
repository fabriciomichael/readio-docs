# Entrada de dados

O módulo `input` disponibiliza funções para ler dados introduzidos pelo utilizador, converter valores e validar entradas na consola.

Todas as funções principais devolvem `std::io::Result`, permitindo tratar erros de entrada e saída.

## 1. Ler texto

A função `input()` lê uma linha introduzida pelo utilizador.

```rust
use readio::input;

fn main() -> std::io::Result<()> {
    println!("Introduz o teu nome:");

    let nome = input()?;

    println!("Olá, {nome}!");

    Ok(())
}
```

## 2. Apresentar uma mensagem personalizada

A função `prompt()` apresenta uma mensagem antes de aguardar a entrada.

```rust
use readio::prompt;

fn main() -> std::io::Result<()> {
    let nome = prompt("Qual é o teu nome? ")?;

    println!("Olá, {nome}!");

    Ok(())
}
```

## 3. Ler números inteiros

A função `input_int()` solicita um número inteiro do tipo `i64`.

Se o utilizador introduzir um valor inválido, a função volta a solicitar a entrada.

```rust
use readio::input_int;

fn main() -> std::io::Result<()> {
    let idade = input_int("Qual é a tua idade? ")?;

    println!("Idade: {idade}");

    Ok(())
}
```

## 4. Ler números decimais

A função `input_float()` permite receber números decimais do tipo `f64`.

A função volta a solicitar a entrada quando o valor não é válido ou não é finito.

```rust
use readio::input_float;

fn main() -> std::io::Result<()> {
    let altura = input_float("Introduz a tua altura: ")?;

    println!("Altura: {altura}");

    Ok(())
}
```

## 5. Converter entradas para outros tipos

A função `input_parse()` permite converter a entrada para qualquer tipo que implemente `FromStr`.

```rust
use readio::input_parse;

fn main() -> std::io::Result<()> {
    let numero: u32 = input_parse("Introduz um número: ")?;

    println!("Número: {numero}");

    Ok(())
}
```

Se a conversão falhar, a função volta a solicitar uma entrada válida.

## 6. Solicitar confirmações

A função `confirm()` solicita uma resposta afirmativa ou negativa e devolve um valor booleano.

Respostas aceites:

- Afirmativas: `s`, `sim`, `y`, `yes`.
- Negativas: `n`, `nao`, `não`, `no`.

```rust
use readio::confirm;

fn main() -> std::io::Result<()> {
    let continuar = confirm("Queres continuar? ")?;

    if continuar {
        println!("Vamos continuar!");
    } else {
        println!("Operação cancelada.");
    }

    Ok(())
}
```

A função volta a solicitar a resposta quando recebe um valor inválido.

## 7. Resumo das funções

| Função | Tipo devolvido | Descrição |
|---|---|---|
| `input()` | `io::Result<String>` | Lê texto. |
| `prompt()` | `io::Result<String>` | Apresenta uma mensagem e lê texto. |
| `input_int()` | `io::Result<i64>` | Lê um número inteiro. |
| `input_float()` | `io::Result<f64>` | Lê um número decimal finito. |
| `input_parse<T>()` | `io::Result<T>` | Converte a entrada para um tipo. |
| `confirm()` | `io::Result<bool>` | Solicita uma confirmação. |

## Próximo capítulo

No próximo capítulo, vamos conhecer as funcionalidades de formatação e controlo do terminal.