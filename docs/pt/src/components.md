# Componentes interactivos

O readio disponibiliza componentes que ajudam a criar interfaces mais dinâmicas e organizadas directamente no terminal.

Neste capítulo vamos conhecer:

- `Spinner`
- `ProgressBar`
- `Table`
- `Menu`
- `Key`

## 1. Spinner

O `Spinner` apresenta um indicador visual de actividade enquanto uma operação está a decorrer.

### Criar um Spinner

```rust
use readio::Spinner;

fn main() -> std::io::Result<()> {
    let mut spinner = Spinner::new("A processar...");

    spinner.start()?;

    for _ in 0..20 {
        std::thread::sleep(spinner.interval());
        spinner.tick()?;
    }

    spinner.finish("Operação concluída!")?;

    Ok(())
}
```

### Conjuntos de animação

É possível escolher diferentes conjuntos de caracteres através de `SpinnerFrames`:

| Conjunto | Descrição |
|---|---|
| `Ascii` | Animação com caracteres ASCII. |
| `Dots` | Animação com pontos. |
| `Line` | Animação com linhas. |
| `Arrows` | Animação com setas. |
| `Braille` | Animação com caracteres Braille. |

Exemplo:

```rust
use readio::{Spinner, SpinnerFrames};

fn main() -> std::io::Result<()> {
    let mut spinner =
        Spinner::with_frames("A carregar...", SpinnerFrames::Dots);

    spinner.start()?;
    spinner.tick()?;
    spinner.finish("Carregamento concluído!")?;

    Ok(())
}
```

### Personalizar a velocidade

O componente disponibiliza três velocidades predefinidas:

- `SpinnerSpeed::Slow` — 200 milissegundos.
- `SpinnerSpeed::Normal` — 100 milissegundos.
- `SpinnerSpeed::Fast` — 50 milissegundos.

Também podes definir um intervalo personalizado com `set_speed_ms()`.

```rust
use readio::{Spinner, SpinnerSpeed};

fn main() -> std::io::Result<()> {
    let mut spinner = Spinner::new("A processar...");

    spinner.set_speed(SpinnerSpeed::Fast);
    spinner.start()?;

    for _ in 0..10 {
        std::thread::sleep(spinner.interval());
        spinner.tick()?;
    }

    spinner.finish("Concluído!")?;

    Ok(())
}
```

**Nota:** o `Spinner` não cria uma thread em segundo plano. A aplicação deve chamar `tick()` para avançar a animação.

## 2. ProgressBar

O `ProgressBar` apresenta visualmente o progresso de uma operação.

### Criar uma barra de progresso

```rust
use readio::ProgressBar;

fn main() -> std::io::Result<()> {
    let mut progress = ProgressBar::new(100);

    progress.start()?;

    for _ in 0..10 {
        std::thread::sleep(std::time::Duration::from_millis(200));
        progress.inc(10)?;
    }

    progress.finish("Processo concluído!")?;

    Ok(())
}
```

### Definir uma largura personalizada

Por padrão, a barra tem 20 caracteres de largura. Podes personalizar esse valor com `with_width()`.

```rust
use readio::ProgressBar;

fn main() -> std::io::Result<()> {
    let mut progress = ProgressBar::with_width(100, 40);

    progress.start()?;
    progress.inc(50)?;
    progress.finish("Concluído!")?;

    Ok(())
}
```

### Controlar o progresso

Os principais métodos são:

| Método | Descrição |
|---|---|
| `start()` | Inicia a barra em 0%. |
| `inc(valor)` | Incrementa o progresso. |
| `set(valor)` | Define o progresso actual. |
| `percentage()` | Devolve a percentagem actual. |
| `set_width(valor)` | Altera a largura da barra. |
| `width()` | Devolve a largura configurada. |
| `finish(mensagem)` | Termina a barra e apresenta uma mensagem. |

Os valores superiores ao total são limitados automaticamente ao valor máximo.

## 3. Table

O `Table` permite organizar e apresentar informações em tabelas na consola.

### Criar uma tabela

```rust
use readio::terminal::Table;

fn main() -> std::io::Result<()> {
    let mut table = Table::new();

    table.add_column("ID");
    table.add_column("Nome");
    table.add_column("Nota");

    table.add_row(["1", "João", "15"])?;
    table.add_row(["2", "Maria", "18"])?;
    table.add_row(["3", "Pedro", "16"])?;

    table.print()?;

    Ok(())
}
```

### Alinhamento das colunas

O readio disponibiliza três opções através de `TableAlignment`:

- `Left` — alinhamento à esquerda.
- `Center` — alinhamento ao centro.
- `Right` — alinhamento à direita.

Exemplo:

```rust
use readio::terminal::{Table, TableAlignment};

fn main() -> std::io::Result<()> {
    let mut table = Table::new();

    table.add_column("Nome");
    table.add_column("Nota");

    table.add_row(["João", "15"])?;
    table.add_row(["Maria", "18"])?;

    table.set_alignment(0, TableAlignment::Center)?;
    table.set_alignment(1, TableAlignment::Right)?;

    table.print()?;

    Ok(())
}
```

Por padrão, as colunas utilizam alinhamento à esquerda. Os valores numéricos são automaticamente alinhados à direita.

**Importante:** cada linha deve conter exactamente o mesmo número de valores que a tabela possui de colunas. Caso contrário, `add_row()` devolve um erro.

## 4. Menu

O `Menu` permite criar menus interactivos navegáveis através do teclado.

### Criar um menu

```rust
use readio::terminal::Menu;

fn main() -> std::io::Result<()> {
    let mut menu = Menu::new("Menu principal");

    menu.add_item("Iniciar");
    menu.add_item("Definições");
    menu.add_item("Sair");

    menu.print()?;

    Ok(())
}
```

### Navegar e seleccionar opções

O método `interact()` permite navegar pelo menu utilizando as teclas direccionais.

```rust
use readio::terminal::Menu;

fn main() -> std::io::Result<()> {
    let mut menu = Menu::new("Escolhe uma opção:");

    menu.add_item("Iniciar");
    menu.add_item("Definições");
    menu.add_item("Sair");

    match menu.interact()? {
        Some(index) => {
            println!("Opção seleccionada: {}", index + 1);
        }
        None => {
            println!("Menu cancelado.");
        }
    }

    Ok(())
}
```

Controlos disponíveis:

- **Seta para cima:** opção anterior.
- **Seta para baixo:** próxima opção.
- **Home:** primeira opção.
- **End:** última opção.
- **Page Up:** primeira opção.
- **Page Down:** última opção.
- **Enter:** confirma a selecção.
- **Escape:** cancela o menu.

O método `interact()` devolve `Some(índice)` quando uma opção é seleccionada ou `None` quando o menu é cancelado.

## 5. Key

O módulo `key` permite identificar e interpretar teclas pressionadas no terminal.

### Tipos de teclas

A enumeração `Key` representa os seguintes eventos:

| Variante | Descrição |
|---|---|
| `Up` | Seta para cima. |
| `Down` | Seta para baixo. |
| `Left` | Seta para a esquerda. |
| `Right` | Seta para a direita. |
| `Home` | Tecla Home. |
| `End` | Tecla End. |
| `PageUp` | Tecla Page Up. |
| `PageDown` | Tecla Page Down. |
| `Enter` | Tecla Enter. |
| `Escape` | Tecla Escape. |
| `Other(char)` | Outro carácter. |

### Ler uma tecla

A função `read_key()` aguarda uma tecla e devolve o respectivo valor.

```rust
use readio::terminal::{Key, read_key};

fn main() -> std::io::Result<()> {
    println!("Pressiona uma tecla:");

    match read_key()? {
        Key::Up => println!("Seta para cima"),
        Key::Down => println!("Seta para baixo"),
        Key::Enter => println!("Enter pressionado"),
        Key::Escape => println!("Escape pressionado"),
        Key::Other(character) => {
            println!("Carácter: {character}");
        }
        _ => println!("Outra tecla pressionada"),
    }

    Ok(())
}
```

### Interpretar sequências de teclas

A função `parse_key()` permite interpretar sequências de caracteres ANSI e convertê-las em valores da enumeração `Key`.

```rust
use readio::terminal::{Key, parse_key};

fn main() -> std::io::Result<()> {
    let key = parse_key("\x1B[A")?;

    if key == Key::Up {
        println!("Seta para cima identificada!");
    }

    Ok(())
}
```

## 6. Resumo dos componentes

| Componente | Finalidade |
|---|---|
| `Spinner` | Indicador visual de actividade. |
| `ProgressBar` | Acompanhamento do progresso. |
| `Table` | Organização de dados em tabelas. |
| `Menu` | Navegação interactiva por opções. |
| `Key` | Identificação e leitura de teclas. |

## Próximo capítulo

No próximo capítulo, vamos apresentar exemplos práticos que combinam diferentes funcionalidades do readio para construir aplicações de linha de comandos.