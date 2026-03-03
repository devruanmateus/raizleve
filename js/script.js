// Abrir e fechar o menu de recursos
const recursosMenuDesktop = document.querySelector('.drop-recursos');
const btnRecursosDesktop = document.querySelector('.btn-recursos-desktop');

const recursosMenuMobile = document.querySelector('.drop-recursos-mobile');
const btnRecursosMobile = document.querySelector('.btn-recursos-mobile');

recursosMenuDesktop.classList.add('hidden');
recursosMenuMobile.classList.add('hidden');

function toggleMenu(menu, event) {
    menu.classList.toggle('hidden');
    event.stopPropagation();
}

// Eventos para abrir os menus
btnRecursosDesktop.addEventListener('click', function(event) {
    toggleMenu(recursosMenuDesktop, event);
});

btnRecursosMobile.addEventListener('click', function(event) {
    toggleMenu(recursosMenuMobile, event);
});

// Fecha os menus ao clicar fora
document.addEventListener('click', function(event) {
    if (!recursosMenuDesktop.contains(event.target) && event.target !== btnRecursosDesktop) {
        recursosMenuDesktop.classList.add('hidden');
    }
    if (!recursosMenuMobile.contains(event.target) && event.target !== btnRecursosMobile) {
        recursosMenuMobile.classList.add('hidden');
    }
});

// Fecha os menus ao redimensionar a tela
window.addEventListener('resize', function() {
  recursosMenuDesktop.classList.add('hidden');
  recursosMenuMobile.classList.add('hidden');
});

// Integração com IA para respostas inteligentes
const API_KEY = ""; // Adicione a chave da API
const messages = [
  {
    role: "system",
    content: "Seu nome é Alívio e você é um chatbot empático. Responda com gentileza, ouça desabafos e ofereça conselhos respeitosos. Sempre sugira procurar ajuda profissional se o desabafo for muito pesado. Mude o assunto quando perguntas fora do tema de apoio emocional forem feitas."
  }
];

async function sendMessageDesabafo() {
  const input = document.getElementById("desabafo");
  const chatDesabafo = document.getElementById("chat-desabafo");
  const userMessage = input.value.trim();

  if (!userMessage) return;

  // Exibe a mensagem do usuário no chat
  const userMsgElement = document.createElement("p");
  userMsgElement.className = "msg";
  userMsgElement.textContent = userMessage;
  chatDesabafo.appendChild(userMsgElement);

  input.value = "";

  // Exibe uma resposta temporária
  const loading = document.createElement("p");
  loading.className = "response-desabafo";
  loading.textContent = "Digitando...";
  chatDesabafo.appendChild(loading);

  // Adiciona a mensagem do usuário ao histórico
  messages.push({ role: "user", content: userMessage });

  // Chamada para API
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: messages,
        temperature: 0.7,
        max_tokens: 200
      })
    });

    const data = await response.json();
    const botReply = data.choices[0].message.content;

    // Remove o "digitando..." e adiciona a resposta real
    chatDesabafo.removeChild(loading);
    const botMsgElement = document.createElement("p");
    botMsgElement.className = "response-desabafo";
    botMsgElement.innerHTML = marked.parse(botReply); // Markdown
    chatDesabafo.appendChild(botMsgElement);

    // Adiciona a resposta da IA ao histórico
    messages.push({ role: "assistant", content: botReply });

  } catch (error) {
    console.error("Sem resposta do servidor: ", error);
    chatDesabafo.removeChild(loading);
    const errorMsg = document.createElement("p");
    errorMsg.className = "response-desabafo";
    errorMsg.textContent = "Desculpe, algo não saiu como esperado agora. Que tal tentar novamente em alguns instantes? Se estiver se sentindo muito sobrecarregado(a), lembre-se que conversar com alguém próximo ou um profissional pode ajudar bastante.";
    chatDesabafo.appendChild(errorMsg);
  }
}
