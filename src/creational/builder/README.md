# Builder - Creational (Criação)

## Intenção

Separar a criação de um objeto complexo do restante do código, permitindo construí-lo de diferentes maneiras.

---

## Entendendo o Builder

O Builder é um padrão que ajuda a criar objetos que possuem muitos detalhes ou etapas de construção.

Em vez de colocar toda a lógica de criação em um único construtor, dividimos esse processo em etapas.

Com ele, podemos:

- Criar objetos aos poucos, etapa por etapa.
- Separar o código que cria o objeto do código que utiliza esse objeto.
- Encadear métodos (*Method Chaining*).
- Criar diferentes versões ou configurações de um mesmo objeto.

### Quando um objeto é considerado complexo?

- Quando possui muitos atributos ou configurações.
- Quando é formado por vários outros objetos.
- Quando precisa seguir várias etapas ou regras para ser criado.

---
## Como implementar?

A implementação pode variar dependendo da linguagem, mas a ideia geralmente segue estes passos:

1. **Criar a classe Builder:** ela será responsável por montar o objeto final.
2. **Definir os métodos de construção:** cada método configura uma parte do objeto.
3. **Retornar o próprio Builder:** os métodos retornam `this`, permitindo encadear chamadas (*Method Chaining*).
4. **Criar um método para finalizar:** retorna o objeto pronto, depois de todas as configurações.
5. **Separar a construção do uso:** quem utiliza o objeto não precisa conhecer todos os detalhes de como ele foi criado.

### Exemplo de fluxo

```typescript
const user = new UserBuilder()
    .setName('Malu')
    .setAge(23)
    .setEmail('malu@email.com')
    .build();
```

Nesse exemplo, o objeto é montado aos poucos. Cada método configura uma informação e o `build()` entrega o objeto final.

---

## Quando utilizar?

Considere utilizar Builder quando:

- A criação de um objeto começa a ficar muito complicada.
- O construtor recebe muitos parâmetros.
- Você precisa criar diferentes versões de um mesmo objeto.
- A criação precisa acontecer em várias etapas.

---

## Consequências

### Vantagens

- **Organização:** separa a criação do objeto do código que utiliza ele.
- **Reutilização:** permite usar o mesmo processo para criar objetos diferentes.
- **Manutenção:** facilita alterar o processo de criação sem mexer em quem utiliza o objeto.
- **SRP:** ajuda a separar responsabilidades.
- **OCP:** permite adicionar novas formas de construção sem precisar alterar todo o código existente.

### Desvantagens

- **Mais código:** pode exigir a criação de várias classes e métodos.
- **Complexidade:** pode complicar o projeto quando usado para criar objetos simples.

---

## Resumo

O Builder facilita a criação de objetos complexos, dividindo a construção em etapas.

Em vez de criar tudo de uma vez, você monta o objeto aos poucos, com mais controle e organização.

**Não precisa usar Builder para qualquer objeto. Se um construtor simples resolve o problema, não há necessidade de complicar.**