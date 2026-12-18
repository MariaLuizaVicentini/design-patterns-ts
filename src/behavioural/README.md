

# Padrões de projeto comportamentais (Behavioural)

Os padrões comportamentais definem como os objetos se comunicam e dividem responsabilidades. Eles ajudam a organizar o fluxo de execução do sistema, evitando que os objetos dependam demais uns dos outros.

## Padrões e suas intenções

- **Chain of Responsibility (Cadeia de Responsabilidade):** passa uma solicitação por uma sequência de objetos até que algum deles consiga atendê-la.

- **Command (Comando):** transforma uma solicitação em um objeto. Isso permite guardar, enfileirar, executar ou desfazer comandos.

- **Interpreter (Interpretador):** define regras para interpretar e executar instruções de uma linguagem específica.

- **Iterator (Iterador):** permite percorrer os elementos de uma coleção sem precisar conhecer como ela funciona internamente.

- **Mediator (Mediador):** centraliza a comunicação entre vários objetos, evitando que eles precisem conhecer e depender diretamente uns dos outros.

- **Memento (Lembrança):** permite salvar o estado de um objeto para restaurá-lo posteriormente, sem expor seus detalhes internos.

- **Observer (Observador):** permite que um objeto avise automaticamente outros objetos quando alguma mudança acontece.

- **State (Estado):** permite que um objeto mude seu comportamento dependendo do estado em que se encontra.

- **Strategy (Estratégia):** permite criar diferentes maneiras de executar uma tarefa e escolher qual delas utilizar conforme a necessidade.

- **Template Method (Método Modelo):** define uma sequência de etapas para executar uma tarefa, permitindo que algumas delas sejam personalizadas pelas classes filhas.

- **Visitor (Visitante):** permite adicionar novas operações a diferentes tipos de objetos sem precisar modificar suas classes.

---

**Uma forma de memorizar:** padrões comportamentais tratam de como os objetos trabalham juntos. O foco não está apenas no que cada objeto faz, mas em como eles se comunicam e dividem o trabalho.