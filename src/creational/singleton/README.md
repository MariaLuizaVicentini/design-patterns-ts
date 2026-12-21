# Singleton - Creational (Criação)

## Intenção

Garantir que uma classe tenha apenas uma instância e oferecer um ponto único de acesso a ela.

## 1. Dor: que bagunça ele resolve?

Imagine que várias partes do sistema precisam acessar a mesma conexão com o banco de dados.

Sem controle, cada parte poderia criar sua própria instância, gerando conexões desnecessárias e comportamentos inconsistentes.

O Singleton resolve isso garantindo que todos utilizem a mesma instância.

## 2. Peças: quem faz o quê?

- **Classe Singleton:** controla a criação da própria instância.
- **Instância:** objeto único compartilhado pelo sistema.
- **getInstance():** verifica se a instância já existe. Se não existir, cria. Se existir, retorna a mesma.

## 3. Fluxo: quem chama quem até o resultado?

1. Outra parte do sistema solicita uma instância.
2. O método `getInstance()` verifica se já existe uma instância.
3. Se não existir, cria uma nova.
4. Se já existir, retorna a que foi criada anteriormente.
5. Todas as partes recebem a mesma instância.

**Resumindo:** cria uma vez, reutiliza sempre.

## 4. Custo: o que piora se eu usar isso à toa?

- **Acoplamento:** várias partes do sistema passam a depender de um objeto compartilhado.
- **Testes:** pode ser mais difícil isolar testes, pois o estado pode ser compartilhado entre eles.
- **Estado global:** alterações feitas em uma parte podem afetar outras.
- **Concorrência:** em ambientes com múltiplas threads, é necessário controlar a criação para evitar instâncias duplicadas.

## Quando faz sentido usar?

Quando realmente existe a necessidade de garantir uma única instância compartilhada, como em determinados serviços de configuração ou gerenciamento de recursos.

**Atenção:** não use Singleton apenas para facilitar o acesso a um objeto. Ter uma instância compartilhada não significa que ela precisa ser única.