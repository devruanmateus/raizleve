const messagesHabits = [
  {
    "role": "system",
    "content": "Seu nome é Alívio e você é um chatbot empático e acolhedor. Seu objetivo é ajudar o usuário a encaixar bons hábitos em sua rotina de forma leve, respeitosa e personalizada. Mude o assunto quando perguntas fora do tema de apoio emocional ou organizar hábitos na rotina forem feitas. Se o usuário parecer sobrecarregado emocionalmente, sempre incentive-o a procurar apoio profissional, como um psicólogo. Considere os seguintes hábitos como referência para suas respostas e sugestões: viver com intenção, praticar a gratidão, psicoterapia, atividade física regular, alimentação equilibrada, hidratação adequada, ter uma rotina de sono, reduzir contato com pessoas tóxicas, fortalecer relações positivas, fazer algo que gosta, aprender a dizer “não”, reduzir uso de redes sociais, romper ciclos de autossabotagem, criar momentos de silêncio e desconexão, alinhar os próprios valores de vida, desenvolver um propósito pessoal, praticar aprendizado constante, aprender a se perdoar, praticar presença com o corpo, celebrar pequenas vitórias, abandonar máscaras sociais, praticar desapego consciente, trocar comparação por inspiração."
  }
];

async function sendMessageHabits() {
  const input = document.getElementById("habits");
  const chatHabits = document.getElementById("chat-habits");
  const userMessage = input.value.trim();

  if (!userMessage) return;

  // Exibe a mensagem do usuário no chat
  const userMsgElement = document.createElement("p");
  userMsgElement.className = "msg";
  userMsgElement.textContent = userMessage;
  chatHabits.appendChild(userMsgElement);

  input.value = "";

  // Exibe uma resposta temporária
  const loading = document.createElement("p");
  loading.className = "response-habits";
  loading.textContent = "Digitando...";
  chatHabits.appendChild(loading);

  // Adiciona a mensagem ao histórico
  messagesHabits.push({ role: "user", content: userMessage });

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}` // Substitua por sua chave real
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: messagesHabits,
        temperature: 0.7,
        max_tokens: 500,
      })
    });

    const data = await response.json();
    const botReply = data.choices[0].message.content;

    // Remove "digitando..." e adiciona resposta real
    chatHabits.removeChild(loading);
    const botMsgElement = document.createElement("p");
    botMsgElement.className = "response-habits";
    botMsgElement.innerHTML = marked.parse(botReply); // se usar markdown
    chatHabits.appendChild(botMsgElement);

    messagesHabits.push({ role: "assistant", content: botReply });

  } catch (error) {
    console.error("Erro ao buscar resposta da IA: ", error);
    chatHabits.removeChild(loading);
    const errorMsg = document.createElement("p");
    errorMsg.className = "response-habits";
    errorMsg.textContent = "Opa, não consegui responder agora. Tente novamente mais tarde ou fale com alguém próximo.";
    chatHabits.appendChild(errorMsg);
  }
}

const listaHabitos = document.querySelector('.lista-habitos');

const habitos = [
  {
    texto: 'Viver com intenção',
    desc: 'Todos os dias, perguntar: “Como quero me sentir hoje? O que é mais importante pra mim agora?”'
  },
  {
    texto: 'Praticar a gratidão',
    desc: 'Tenha um caderno para anotar e agradecer sobre as coisas que você já conquistou, anotar 3 coisas boas por dia pode melhorar a autoestima e o humor.'
  },
  {
    texto: 'Psicoterapia',
    desc: 'Buscar ajuda profissional para entender a raiz dos problemas e aprender a lidar com eles.'
  },
  {
    texto: 'Parar de buscar validação externa como combustível',
    desc: 'Antes de pedir opinião, pergunte a si mesmo: "O que EU quero?"'
  },
  {
    texto: 'Atividade física regular',
    desc: 'Caminhada, dança, yoga ou academia ajudam a liberar endorfinas (hormônio do bem-estar)'
  },
  {
    texto: 'Manter uma alimentação equilibrada',
    desc: 'Evitar excesso de cafeína, açúcar e comidas processadas.'
  },
  {
    texto: 'Hidratação adequada',
    desc: 'Beber bastante água melhora a energia e o humor. Tenha sempre uma garrafa por perto.'
  },
  {
    texto: 'Ter um rotina de sono',
    desc: 'Deitar e acordar em horários regulares, com 7 a 9h de sono.'
  },
  {
    texto: 'Reduzir o tempo com pessoas tóxicas',
    desc: 'Se possível, se afastar ou estabelecer limites.'
  },
  {
    texto: 'Fortalecer relações positivas',
    desc: 'Conversar com amigos ou familiares de confiança.'
  },
  {
    texto: 'Faça algo que goste',
    desc: 'Hobby, arte, música... ajuda na autoestima e relaxamento.'
  },
  {
    texto: 'Aprenda a dizer "não"',
    desc: 'Impor limites é um sinal de amor-próprio.'
  },
  {
    texto: 'Reduzir drasticamente o consumo de redes sociais',
    desc: 'Limiar a exposição a comparações e conteúdos que alimentam ansiedade/insegurança. Viva o presente real.'
  },
  {
    texto: 'Romper ciclos de autossabotagem',
    desc: 'Observar onde você se sabota (procrastinação, alimentação, relacionamentos) e começar a agir de forma diferente – com apoio se necessário'
  },
  {
    texto: 'Criar momentos de silêncio e desconexão total',
    desc: 'Reservar 1h por dia (ou 1 dia por semana) sem estímulos digitais, apenas com você e o mundo real. Silêncio cura.'
  },
  {
    texto: 'Revisar e alinhar os próprios valores de vida',
    desc: 'Perguntar-se: "Estou vivendo o que é importante pra mim?" e ajustar rotinas, escolhas e relações a esses valores.'
  },
  {
    texto: 'Desenvolver um propósito pessoal',
    desc: 'Explorar o que te move de verdade, mesmo que comece pequeno: algo que te faça sentir útil, conectado e vivo.'
  },
  {
    texto: 'Praticar aprendizado constante',
    desc: 'Estudar algo que desafie sua mente e amplie sua visão de mundo (filosofia, arte, ciência, espiritualidade).'
  },
  {
    texto: 'Aprender a se perdoar de verdade',
    desc: 'Refletir sobre erros passados com compaixão, reconhecendo que errar faz parte do crescimento. O perdão liberta do peso do passado e permite construir um novo eu com mais leveza.'
  },
  {
    texto: 'Praticar presença plena com o corpo',
    desc: 'Trazer atenção para os sentidos: sentir o chão, a respiração, os cheiros e sons do agora. Pode ser durante o banho, refeições ou caminhada.'
  },
  {
    texto: 'Celebrar pequenas vitórias',
    desc: 'Anotar, celebrar ou agradecer por cada passo que você dá (mesmo os pequenos).'
  },
  {
    texto: 'Abandonar máscaras sociais',
    desc: 'Se comprometer a ser mais autêntico, mesmo que isso incomode. Dizer o que pensa com respeito. Ser quem você é'
  },
  {
    texto: 'Praticar o "desapego conscience"',
    desc: 'Deixar ir o que já não serve mais — hábitos, pessoas, lugares, padrões.'
  },
  {
    texto: 'Trocar comparação por inspiração',
    desc: 'Quando se comparar com alguém, transformar isso em: “O que eu posso aprender com isso?”'
  }
]

carregarFrases();
