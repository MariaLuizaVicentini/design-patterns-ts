# Builder — Creational (Criação)

## Intenção

Separar o processo de construção de um objeto da sua utilização, permitindo montá-lo em diferentes etapas e configurações.

---

## Entendendo o Builder

O Builder é um padrão de projeto utilizado para organizar a criação de objetos que possuem muitas configurações ou etapas de construção.

Em vez de passar todas as informações de uma vez para um construtor, podemos dividir a criação em métodos menores, cada um responsável por configurar uma parte do objeto.

**A ideia é construir o objeto aos poucos, até que ele esteja pronto para ser utilizado.**

### Qual problema ele resolve?

Imagine um objeto que precisa receber muitas informações para ser criado.

Com o tempo, seu construtor pode ficar difícil de entender, utilizar e manter.

O Builder resolve esse problema separando a construção em etapas mais claras.

### Como funciona?

1. Criamos uma classe responsável pela construção do objeto (Builder).
2. Cada método configura uma parte do objeto.
3. Os métodos retornam `this`, permitindo encadear chamadas.
4. Um método `build()` finaliza a construção e retorna o objeto pronto.

### Exemplo de utilização

```typescript
const meal = new MealBuilder()
    .setMain('Hambúrguer')
    .setSide('Batata frita')
    .setDrink('Refrigerante')
    .build();
```

Nesse exemplo, cada método configura uma parte da refeição.

O `build()` finaliza o processo e entrega o objeto construído.

---

## Como implementar?

A implementação pode variar dependendo da linguagem e da necessidade do projeto.

De maneira geral, podemos seguir estes passos:

1. **Criar o objeto:** definir a estrutura do objeto que será construído.
2. **Criar o Builder:** criar uma classe responsável por montar esse objeto.
3. **Definir os métodos:** cada método configura uma parte do objeto.
4. **Retornar `this`:** permitir o encadeamento dos métodos (*Method Chaining*).
5. **Criar o `build()`:** finalizar a construção e retornar o objeto pronto.

### Exemplo de fluxo

```typescript
const user = new UserBuilder()
    .setName('Malu')
    .setAge(23)
    .setEmail('malu@email.com')
    .build();
```

O resultado é um objeto `User` construído a partir das configurações definidas no Builder.

---

## Quando utilizar?

Considere utilizar Builder quando:

- A criação de um objeto possui muitas configurações.
- O construtor começa a receber muitos parâmetros.
- Existem diferentes maneiras de montar o mesmo tipo de objeto.
- A construção precisa seguir várias etapas ou regras.

**Atenção:** nem todo objeto precisa de um Builder. Se um construtor simples resolve o problema, não há necessidade de adicionar essa complexidade.

---

## Consequências

### Vantagens

- **Organização:** divide a construção em etapas menores.
- **Legibilidade:** deixa mais claro quais configurações estão sendo realizadas.
- **Manutenção:** facilita alterar o processo de construção.
- **Flexibilidade:** permite criar diferentes configurações de um mesmo objeto.
- **SRP:** ajuda a separar a responsabilidade de construir da responsabilidade de utilizar o objeto.

### Desvantagens

- **Mais código:** exige a criação de classes e métodos adicionais.
- **Complexidade:** pode tornar a implementação desnecessariamente complicada para objetos simples.

---

## Resumo

O Builder organiza a criação de objetos dividindo sua construção em etapas.

Em vez de passar todas as informações de uma vez, você configura cada parte separadamente e, ao final, utiliza `build()` para obter o objeto pronto.

**Builder = construir um objeto aos poucos, de maneira organizada e controlada.**