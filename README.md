# Sorteador de Números

![Sorteador de Números - Rocketseat](https://user-images.githubusercontent.com/placeholder/sorteador-numeros.png)

## Sobre o Projeto

Projeto desenvolvido como desafio "Faça Você Mesmo" da **Rocketseat**, focado na aplicação prática de conceitos fundamentais de JavaScript moderno e boas práticas de desenvolvimento web.

## 🎯 Aprendizados Principais

### 1. **Tratamento de Erros com Try-Catch**

Implementação de blocos `try-catch` para capturar e tratar erros durante a geração de números aleatórios, garantindo uma experiência robusta e informativa para o usuário.

```javascript
try {
  raffling();
  // lógica de exibição
} catch (error) {
  console.error("Erro ao gerar sorteio:", error.message);
  alert("Tente novamente com caracteres válidos.");
}
```

### 2. **Async/Await e Promises**

Aprendizado completo sobre programação assíncrona desde o zero, utilizando:

- **Promises**: Criação de promessas customizadas para controlar delays
- **Async/Await**: Implementação de funções assíncronas para executar operações sequenciais com elegância

```javascript
function awaitTime(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function createDrawn() {
  raffling();
  for (let i = 0; i < userNumbers.length; i++) {
    // exibição dos números
    await awaitTime(1500);
  }
}
```

### 3. **Validação de Erros Robusta**

Implementação de validações preventivas e informativas:

- Verificação de intervalos válidos (mínimo < máximo)
- Validação de quantidade de números disponíveis para sorteio único
- Tratamento de campos vazios
- Feedback claro ao usuário através de alerts

### 4. **Semântica HTML**

Utilização correta de elementos semânticos para melhor acessibilidade e estrutura:

- `<fieldset>` e `<legend>` para agrupamento lógico de formulários
- `<label>` associadas aos inputs com atributos `aria-label`
- Atributo `aria-live="polite"` para anúncio de resultados dinâmicos
- Estrutura hierárquica adequada de headings

## 🚀 Funcionalidades

- ✅ Geração de números aleatórios em intervalo customizável
- ✅ Opção de números únicos (sem repetição)
- ✅ Exibição animada dos resultados com delay entre números
- ✅ Validação completa de entrada de dados
- ✅ Interface responsiva e acessível
- ✅ Múltiplos sorteios com histórico

## 📂 Estrutura do Projeto

```
sorteadorNumeros/
├── index.html       # Estrutura HTML semântica
├── script.js        # Lógica JavaScript com async/await
├── styles/          # Folhas de estilo organizadas
└── assets/          # Recursos visuais
```

## 💡 Tecnologias Utilizadas

- **HTML5** - Semântica e acessibilidade
- **CSS3** - Estilização responsiva
- **JavaScript ES6+** - Async/Await, Promises, DOM manipulation

## 📝 Conceitos-Chave Aplicados

| Conceito       | Aplicação                                               |
| -------------- | ------------------------------------------------------- |
| Try-Catch      | Tratamento seguro de erros na geração de sorteios       |
| Async/Await    | Controle de fluxo assíncrono para animação sequencial   |
| Promises       | Criação de delays controlados entre exibições           |
| Validação      | Prevenção de erros com múltiplas camadas de verificação |
| Semântica HTML | Melhora de acessibilidade e estrutura                   |

---

**Desenvolvido com:** ❤️ Rocketseat - Faça Você Mesmo
