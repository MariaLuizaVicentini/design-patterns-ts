# Builder — Creational (Criação)

## Intenção

Separar o processo de construção de um objeto complexo da sua utilização, permitindo montá-lo em diferentes etapas e configurações.

---

## Entendendo o Builder

O Builder é um padrão de projeto utilizado para organizar a criação de objetos que possuem muitas configurações ou etapas de construção.

Em vez de passar todas as informações de uma vez para um construtor, podemos dividir a criação em métodos menores, cada um responsável por configurar uma parte do objeto.

**A ideia é construir o objeto aos poucos, até que ele esteja pronto para ser utilizado.**

### Qual problema ele resolve?

Imagine um objeto que precisa receber muitas informações para ser criado (o chamado *Telescoping Constructor*, ou múltiplas combinações de `null`/`undefined`).

Com o tempo, seu construtor pode ficar difícil de entender, utilizar e manter.

O Builder resolve esse problema separando a construção em etapas mais claras — e, quando há variações de montagem, usando um contrato (interface, classe abstrata ou protocolo) para definir as etapas sem colocar a implementação concreta nele.

### Como funciona?

1. Criamos o contrato/abstração (quando houver mais de um tipo de montagem) e a classe responsável pela construção do objeto (Builder).
2. Cada método configura uma parte do objeto no Produto interno.
3. Os métodos retornam `this`, permitindo encadear chamadas.
4. Um método `build()` valida, reseta o estado interno (se necessário) e finaliza a construção retornando o objeto pronto.

### Exemplo de utilização

```typescript
interface Meal {
    main: string;
    side?: string;
    drink?: string;
}

interface MealBuilderContract {
    setMain(main: string): this;
    setSide(side: string): this;
    setDrink(drink: string): this;
    build(): Meal;
}

class MealBuilder implements MealBuilderContract {
    private meal: Meal = { main: '' };

    setMain(main: string): this {
        this.meal.main = main;
        return this;
    }

    setSide(side: string): this {
        this.meal.side = side;
        return this;
    }

    setDrink(drink: string): this {
        this.meal.drink = drink;
        return this;
    }

    build(): Meal {
        if (!this.meal.main.trim()) {
            throw new Error('Prato principal (main) é obrigatório.');
        }

        const result: Meal = { ...this.meal };
        this.reset();
        return result;
    }

    private reset(): void {
        this.meal = { main: '' };
    }
}

const meal = new MealBuilder()
    .setMain('Hambúrguer')
    .setSide('Batata frita')
    .setDrink('Refrigerante')
    .build();