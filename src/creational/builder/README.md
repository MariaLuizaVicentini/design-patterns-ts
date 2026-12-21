# Builder — Creational (Criação)

## Intenção

Separar a construção de um objeto da sua utilização, permitindo montá-lo em diferentes etapas e configurações.

## 1. Dor: que bagunça ele resolve?

Imagine um objeto que precisa de muitas informações para ser criado.

Com o tempo, seu construtor pode receber tantos parâmetros que fica difícil entender o que cada um representa.

Também pode ser necessário criar diferentes versões do mesmo objeto, com configurações distintas.

O Builder resolve isso dividindo a construção em etapas, deixando a criação mais organizada e fácil de entender.

## 2. Peças: quem faz o quê?

- **Produto (Product):** objeto que será construído.
- **Builder:** responsável por montar o produto aos poucos.
- **Interface (Builder Contract):** define os métodos que um Builder precisa implementar, quando existe essa necessidade.
- **build():** finaliza a construção e entrega o objeto pronto.
- **Director (opcional):** define uma sequência de construção, reutilizando as etapas do Builder.

## 3. Fluxo: quem chama quem até o resultado?

1. Criamos um Builder.
2. Chamamos seus métodos para configurar cada parte do objeto.
3. Cada método altera o estado interno do Builder e retorna `this`.
4. Chamamos `build()` para finalizar a construção.
5. O Builder entrega o objeto pronto.
6. Se necessário, reseta seu estado interno para permitir uma nova construção.

**Resumindo:** configura aos poucos, finaliza e entrega o objeto pronto.

## 4. Custo: o que piora se eu usar isso à toa?

- **Complexidade:** adiciona classes e métodos que talvez não sejam necessários.
- **Mais código:** uma criação simples pode acabar exigindo um Builder inteiro.
- **Manutenção:** é preciso manter o Builder atualizado conforme o Produto muda.
- **Estado interno:** se não houver cuidado com o reset, uma construção pode carregar configurações da anterior.

## Quando faz sentido usar?

Quando um objeto possui muitas configurações, etapas de construção ou diferentes combinações possíveis.

**Atenção:** nem todo objeto precisa de um Builder. Se um construtor simples já resolve o problema, adicionar esse padrão pode complicar algo que era simples.