### 🧪 Desafio — Singleton: Gerenciador de logs

Você recebeu a tarefa de implementar um gerenciador de logs para uma aplicação.

A aplicação deve possuir apenas um gerenciador de logs, compartilhado entre diferentes módulos.

**Regras de negócio:**

1. Deve ser possível registrar mensagens de log.
2. Cada registro deve conter a mensagem e a data de criação.
3. Deve ser possível consultar todos os logs registrados.
4. Deve ser possível limpar o histórico de logs.
5. Independentemente de onde o gerenciador for acessado, todos devem compartilhar o mesmo histórico.

**Critério principal:** não pode existir mais de uma instância do gerenciador durante a execução da aplicação.

**Teste esperado:**
- Um módulo registra duas mensagens.
- Outro módulo acessa o gerenciador.
- O segundo módulo deve encontrar as mesmas mensagens registradas pelo primeiro.

**Tecnologia:** TypeScript.

**Sua responsabilidade:** implementar a solução utilizando o padrão Singleton.