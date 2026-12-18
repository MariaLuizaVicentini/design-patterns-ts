

# Padrões de projeto de criação (Creational)

Os padrões de criação ajudam a controlar e organizar a criação de objetos. Eles evitam que o restante do código fique diretamente dependente de classes concretas ou precise conhecer todos os detalhes de como os objetos são construídos.

O objetivo é deixar a criação mais flexível, permitindo escolher quais objetos criar, como criá-los e quando criá-los sem espalhar essa responsabilidade pelo sistema.

## Padrões e suas intenções

Os padrões de criação originais da GoF são:

- **Abstract Factory (Fábrica Abstrata):** permite criar famílias de objetos relacionados sem precisar conhecer as classes concretas utilizadas.

- **Builder (Construtor):** separa a construção de um objeto complexo da sua estrutura final, permitindo criar diferentes versões usando o mesmo processo.

- **Factory Method (Método de Fábrica):** define um método para criar objetos, mas deixa as classes filhas decidirem qual tipo de objeto será criado.

- **Prototype (Protótipo):** permite criar novos objetos copiando um objeto que já existe, em vez de construí-los do zero.

- **Singleton (Instância Única):** garante que uma classe tenha apenas uma instância e disponibiliza um ponto de acesso a ela.

---

**Uma forma de memorizar:** padrões de criação tratam de como os objetos nascem. O foco é organizar essa responsabilidade para que o restante do sistema não precise conhecer os detalhes da instanciação.