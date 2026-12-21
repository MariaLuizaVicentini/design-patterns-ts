# Singleton - Creational (Criação)

## Intenção

Garantir que uma classe tenha **apenas uma instância durante a execução do programa** e que essa instância possa ser acessada de qualquer parte da aplicação.

---

## Entendendo o Singleton

O Singleton resolve dois problemas:

- **Uma única instância:** impede que vários objetos da mesma classe sejam criados. Isso é útil quando diferentes partes do programa precisam compartilhar o mesmo recurso, como uma conexão, uma configuração ou um gerenciador.
- **Acesso global:** oferece um ponto único para acessar esse objeto em qualquer parte da aplicação.

Na prática, várias partes do programa utilizam o mesmo objeto, em vez de cada uma criar o seu próprio.

### Cuidados ao utilizar

Apesar de ser bastante conhecido, o Singleton pode trazer problemas se for usado sem necessidade.

- Pode dificultar os testes, pois várias partes do programa dependem do mesmo objeto.
- Pode gerar problemas quando diferentes partes do programa tentam acessar ou modificar o objeto ao mesmo tempo (concorrência).
- Pode deixar o código muito dependente de um objeto global.

Além disso, o Singleton reúne duas responsabilidades: controlar a criação do objeto e fornecer acesso global a ele. Isso vai contra o **SRP (Princípio da Responsabilidade Única)**.

Inclusive, Erich Gamma, um dos autores do livro *Design Patterns (GoF)*, já comentou que provavelmente retiraria o Singleton se o livro fosse escrito novamente hoje, pois seu uso muitas vezes indica problemas na estrutura do código.

---

## Quando utilizar?

Considere utilizar Singleton quando:

- Uma classe realmente precisa ter apenas uma instância durante a execução do programa.
- Diferentes partes da aplicação precisam compartilhar o mesmo objeto.
- Você precisa centralizar o acesso a alguma configuração ou recurso compartilhado.

**Atenção:** não use Singleton apenas para facilitar o acesso a um objeto. Antes, avalie se ele realmente precisa ser único e global.

---

## Como implementar?

A implementação pode mudar dependendo da linguagem, mas a ideia geralmente segue estes passos:

1. Criar um atributo privado para guardar a única instância da classe.
2. Criar um método público para acessar essa instância.
3. Verificar se a instância já existe:
   - Se existir, retornar a instância existente.
   - Se não existir, criar uma nova e armazená-la.
4. Impedir que outras partes do programa criem objetos diretamente. Em TypeScript, por exemplo, podemos fazer isso deixando o construtor como `private`.

### Lazy Instantiation (Criação sob demanda)

Significa criar o objeto somente quando ele for necessário, em vez de criá-lo logo no início do programa.

No Singleton, isso significa que a instância só é criada na primeira chamada de acesso. Nas próximas chamadas, o mesmo objeto é retornado.

---

## Consequências

### Vantagens

- **Instância controlada:** garante que o acesso ao objeto passe por um único ponto.
- **Compartilhamento:** diferentes partes do programa utilizam a mesma instância.
- **Criação sob demanda:** o objeto só é criado quando necessário (*Lazy Instantiation*).
- **Controle de concorrência:** é possível utilizar mecanismos como `Thread Lock` para evitar acessos simultâneos problemáticos.

### Desvantagens

- **Testes mais difíceis:** o estado compartilhado pode interferir nos testes.
- **Quebra do SRP:** a classe controla sua própria criação e também fornece acesso global.
- **Concorrência:** exige cuidados quando várias partes do programa acessam ou modificam a instância ao mesmo tempo.
- **Acoplamento:** outras partes do código podem ficar muito dependentes dessa instância global.

---

## Resumo

O Singleton garante que uma classe tenha apenas um objeto e oferece um ponto de acesso compartilhado para ele.

Apesar de resolver alguns problemas, também pode criar dependências desnecessárias e dificultar a manutenção e os testes.

**A ideia não é usar Singleton sempre que precisar compartilhar um objeto, mas somente quando existir uma necessidade real de garantir uma única instância.**