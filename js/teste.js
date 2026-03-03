document.querySelector('.btn-comecar-teste').addEventListener('click', function() {
  let testeSelecionado = document.querySelector('input[name="tipo-teste"]:checked').value;

  const perguntas = {
    ansiedade: [], 

    depressao: [],

    stress: [],

    autoestima: []
  };

  const perguntasAnsiedade = [
    "Com que frequência você sente uma sensação de apreensão ou nervosismo sem motivo aparente?",
    "Com que frequência você se preocupa com situações cotidianas, mesmo sem um motivo claro?",
    "Você se sente tenso(a) ou inquieto(a) sem saber por quê?",
    "Com que frequência você sente uma sensação de sufocamento ou falta de ar?",
    "Com que frequência você tem dificuldade de relaxar, mesmo quando está em um ambiente calmo?",
    "Com que frequência você sente que seus pensamentos estão acelerados e fora de controle?",
    "Você evita determinadas situações sociais ou compromissos por medo de sentir ansiedade?",
    "Com que frequência você sente que a ansiedade interfere nas suas atividades diárias?",
    "Você tem dificuldades para controlar suas preocupações, mesmo sabendo que não há motivos reais para isso?",
    'Você sente uma sensação de "nervosismo" no corpo, como mãos suadas ou tremores?',
    "Com que frequência você tem dificuldades para dormir devido a pensamentos ansiosos?",
    "Com que frequência você sente que a ansiedade afeta sua capacidade de concentração?",
    "Você sente que a ansiedade está constantemente presente em sua vida, mesmo quando não há algo específico para se preocupar?",
    "Você se sente tenso(a) ou nervoso(a) ao ter que tomar decisões, mesmo que simples?",
    "Com que frequência você experimenta sintomas físicos, como dor no peito ou falta de ar, sem razão aparente?"
  ];

  const perguntasDepressao = [
    "Você sente que perdeu o interesse em atividades que antes gostava?",
    "Você se sente sem energia ou cansado(a) mesmo sem esforço físico intenso?",
    "Você tem dificuldade em se concentrar em tarefas do dia a dia?",
    "Você sente que sua vida não tem sentido ou propósito?",
    "Você percebe mudanças no seu apetite (comer muito mais ou muito menos)?",
    "Você sente que está se afastando das pessoas, mesmo sem motivo?",
    "Você se sente incapaz de sentir felicidade, mesmo em momentos bons?",
    "Você se sente frequentemente culpado(a) ou um peso para os outros?",
    "Você tem tido dificuldade para dormir ou sente que dorme demais?",
    "Você sente um aperto no peito ou tristeza sem motivo aparente?",
    "Você sente que seu desempenho no trabalho/estudos tem piorado?",
    "Você se sente sobrecarregado(a) ao pensar no futuro?",
    "Você já pensou que sua vida não vale a pena?",
    "Você sente que não tem controle sobre suas emoções?",
    "Você sente dificuldade para tomar decisões simples?"
  ];
  const perguntasStress = [
    "Você se sente sobrecarregado(a) com suas responsabilidades?",
    "Você tem sentido dores de cabeça ou tensão muscular sem causa física aparente?",
    "Você sente que está sempre correndo contra o tempo?",
    "Você tem dificuldade para relaxar, mesmo em momentos de descanso?",
    "Você se sente irritado(a) ou impaciente sem motivo claro?",
    "Você tem tido dificuldade para dormir por causa de preocupações?",
    "Você sente que sua mente está sempre cheia de pensamentos acelerados?",
    "Você tem sentido palpitações ou aceleração do coração sem esforço físico?",
    "Você sente que está sempre no limite do seu emocional?",
    "Você tem se afastado das pessoas por se sentir esgotado(a)?",
    "Você sente que pequenas coisas do dia a dia te deixam extremamente frustrado(a)?",
    "Você sente que tem perdido o controle das suas emoções em situações estressantes?",
    "Você sente que precisa sempre estar fazendo algo e não consegue ficar parado(a)?",
    "Você já sentiu que seu corpo está sempre tenso ou rígido?",
    "Você sente que não consegue lidar com os desafios da vida?"
  ];
  const perguntasAutoestima = [
    "Você se sente satisfeito(a) com quem você é?",
    "Você costuma se comparar negativamente com outras pessoas?",
    "Você sente que suas opiniões e sentimentos são importantes?",
    "Você evita desafios por medo de falhar?",
    "Você sente que é capaz de alcançar seus objetivos?",
    "Você acredita que merece ser amado(a) e respeitado(a)?",
    "Você se preocupa excessivamente com o que os outros pensam de você?",
    "Você sente orgulho das suas conquistas, mesmo pequenas?",
    "Você sente que sua aparência afeta sua confiança?",
    "Você se sente confortável ao receber elogios?",
    "Você sente que tem valor, independentemente do que os outros dizem?",
    "Você já deixou de tentar algo por achar que não era bom(a) o suficiente?",
    "Você sente que tem qualidades positivas que te diferenciam?",
    "Você acredita que pode aprender e melhorar continuamente?",
    "Você sente que tem controle sobre sua vida e decisões?"
  ];
  
  // Usando o loop para adicionar perguntas adicionais
  perguntasAnsiedade.forEach(pergunta => {
    perguntas.ansiedade.push({
      pergunta: pergunta,
      respostas: ["Nunca", "Raramente", "Frequentemente", "Quase sempre"],
      valores: [1, 2, 3, 4]
    });
  });

  perguntasDepressao.forEach(pergunta => {
    perguntas.depressao.push({
      pergunta: pergunta,
      respostas: ["Nunca", "Raramente", "Frequentemente", "Quase sempre"],
      valores: [1, 2, 3, 4]
    });
  });

  perguntasStress.forEach(pergunta => {
    perguntas.stress.push({
      pergunta: pergunta,
      respostas: ["Nunca", "Raramente", "Frequentemente", "Quase sempre"],
      valores: [1, 2, 3, 4]
    });
  });

  perguntasAutoestima.forEach(pergunta => {
    perguntas.autoestima.push({
      pergunta: pergunta,
      respostas: ["Nunca", "Raramente", "Frequentemente", "Quase sempre"],
      valores: [1, 2, 3, 4]
    });
  });

  document.querySelector(".teste-introducao-bg").innerHTML = `
    <section class="teste-bg">
      <div class="teste container">
        <div class="info-teste">
          <p class="b5">Tipo: <span id="categoria-teste"></span></p>
          <p class="b5"><span id="respondidas"></span>/<span id="total-perguntas"></span></p>
        </div>

        <h2 id="pergunta" class="b7"></h2>

        <div class="lista-questoes"></div>
        
        <button id="btn-responder" class="btn-responder botao">Responder</button>
      </div>
    </section>
  `;

  let perguntaAtual = 0;
  let respostasSelecionadas = [];
  let questoesContainer = document.querySelector(".lista-questoes");
  let categoriaTeste = document.getElementById("categoria-teste");
  let respondidas = document.getElementById("respondidas");
  let totalPerguntas = document.getElementById("total-perguntas");
  let perguntaElemento = document.getElementById("pergunta");
  let btnResponder = document.getElementById("btn-responder");

  function carregarPergunta() {
    const pergunta = perguntas[testeSelecionado][perguntaAtual];

    categoriaTeste.textContent = testeSelecionado.charAt(0).toUpperCase() + testeSelecionado.slice(1);
    respondidas.textContent = perguntaAtual + 1;
    totalPerguntas.textContent = perguntas[testeSelecionado].length;
    perguntaElemento.textContent = pergunta.pergunta;

    questoesContainer.innerHTML = ""; // Limpa respostas anteriores

    pergunta.respostas.forEach((resposta, index) => {
      const label = document.createElement("label");
      label.classList.add("questoes");

      const input = document.createElement("input");
      input.type = "radio";
      input.name = "marcar-resposta";
      input.value = pergunta.valores[index];

      const span = document.createElement("span");
      span.classList.add("custom-radio");

      label.appendChild(input);
      label.appendChild(span);
      label.appendChild(document.createTextNode(resposta));
      questoesContainer.appendChild(label);
    });
  }

  btnResponder.addEventListener("click", function() {
    const selectedOption = document.querySelector('input[name="marcar-resposta"]:checked');
  
    if (selectedOption) {
      respostasSelecionadas.push(parseInt(selectedOption.value));
      perguntaAtual++;
  
      if (perguntaAtual < perguntas[testeSelecionado].length) {
        carregarPergunta();
      } else {
        mostrarResultado();
      }
    } else {
      alert("Por favor, selecione uma resposta.");
    }
  });

  function mostrarResultado() {
    let pontuacaoTotal = respostasSelecionadas.reduce((acc, val) => acc + val, 0);
    
    let resultadoTexto = "";
    let recomendacoes = [];

    if (testeSelecionado == 'ansiedade') {
      if (pontuacaoTotal <= 30) {
        resultadoTexto = "Você apresenta um nível baixo de ansiedade, o que significa que, no geral, você lida bem com situações do dia a dia sem sentir preocupações excessivas. Pequenos momentos de estresse podem ocorrer, mas não costumam afetar significativamente seu bem-estar. No entanto, manter hábitos saudáveis pode ajudá-lo a continuar equilibrado.";
        recomendacoes = [
          "Continue cultivando hábitos saudáveis, como boa alimentação e sono regulado.",
          "Pratique atividades relaxantes, como meditação ou exercícios leves.",
          "Mantenha uma rotina organizada para evitar acúmulo de tarefas.",
          "Lembre-se de reservar momentos para lazer e autocuidado."
        ];
      } else if (pontuacaoTotal <= 45) {
        resultadoTexto = "Seu nível de ansiedade é moderado, o que significa que você pode enfrentar momentos de preocupação e estresse que impactam sua rotina. É normal sentir inquietação em algumas situações, mas se perceber que isso tem afetado seu foco ou bem-estar, é importante adotar estratégias para gerenciar melhor esses sentimentos.";
        recomendacoes = [
          "Pratique técnicas de respiração profunda para acalmar sua mente.",
          "Estabeleça momentos de descanso entre suas atividades diárias.",
          "Escreva seus pensamentos para aliviar a sobrecarga mental.",
          "Converse com alguém de confiança sobre suas preocupações."
        ];
      } else {
        resultadoTexto = "Seu nível de ansiedade é elevado, indicando que preocupações intensas e sintomas como tensão, inquietação e dificuldade de concentração podem estar interferindo no seu dia a dia. Esses sinais podem ser um alerta de que sua saúde mental precisa de mais atenção.";
        recomendacoes = [
          "Experimente técnicas de relaxamento, como mindfulness e ioga.",
          "Reduza o consumo de cafeína e alimentos que possam aumentar a agitação",
          "Organize sua rotina para evitar sobrecarga e momentos de tensão.",
          "Considere buscar apoio profissional para um acompanhamento mais profundo"
        ];
      }
    } else if (testeSelecionado == 'depressao') {
      if (pontuacaoTotal <= 30) {
        resultadoTexto = "Você apresenta um baixo nível de depressão, o que indica que, no geral, seu humor e bem-estar emocional estão equilibrados. Pequenos momentos de tristeza ou desmotivação podem ocorrer, mas não afetam significativamente sua vida. Ainda assim, manter hábitos saudáveis é essencial para preservar esse equilíbrio.";
        recomendacoes = [
          "Pratique atividades que tragam prazer e satisfação, como hobbies ou esportes.",
          "Mantenha uma boa rotina de sono e alimentação equilibrada.",
          "Cultive boas relações sociais e reserve tempo para se conectar com amigos e familiares.",
          "Faça pequenas pausas ao longo do dia para evitar a sobrecarga mental."
        ];
      } else if (pontuacaoTotal <= 45) {
        resultadoTexto = "Seu nível de depressão é moderado, o que pode significar que você tem momentos frequentes de tristeza, desânimo ou falta de motivação. Essas emoções podem tornar algumas atividades do dia a dia mais difíceis, mas ainda há espaço para encontrar equilíbrio e melhorar sua qualidade de vida.";
        recomendacoes = [
          "Estabeleça pequenas metas diárias para manter um senso de realização.",
          "Pratique atividades físicas leves, como caminhadas ao ar livre.",
          "Evite o isolamento social e converse com alguém de confiança.",
          "Mantenha uma rotina estruturada para evitar o excesso de tempo ocioso."
        ];
      } else {
        resultadoTexto = "Seu nível de depressão é elevado, o que indica que sentimentos como tristeza intensa, desmotivação e cansaço emocional podem estar impactando seu dia a dia de forma significativa. Se esses sintomas persistirem, é importante buscar apoio profissional, pois você não precisa enfrentar isso sozinho.";
        recomendacoes = [
          "Evite se cobrar demais e reconheça pequenas conquistas diárias.",
          "Experimente técnicas de relaxamento, como meditação e respiração profunda.",
          "Tente manter contato com pessoas queridas, mesmo que seja difícil no momento.",
          "Se sentir que está ficando difícil lidar sozinho, busque ajuda profissional – sua saúde mental é importante."
        ];
      }
    } else if (testeSelecionado == 'stress') {
      if (pontuacaoTotal <= 30) {
        resultadoTexto = "Seu nível de estresse está baixo, indicando que você consegue lidar bem com desafios do dia a dia sem se sentir sobrecarregado. Isso é ótimo para sua saúde mental e física, mas é sempre bom manter hábitos que ajudem a prevenir o acúmulo de tensão.";
        recomendacoes = [
          "Continue organizando seu tempo e evitando sobrecarga de tarefas.",
          "Pratique atividades relaxantes, como ouvir música ou meditar.",
          "Reserve momentos do dia para lazer e descanso.",
          "Mantenha um estilo de vida equilibrado, com boa alimentação e sono regular."
        ];
      } else if (pontuacaoTotal <= 45) {
        resultadoTexto = "Seu nível de estresse é moderado, o que significa que alguns desafios do dia a dia estão começando a pesar. Talvez você se sinta mais impaciente, cansado ou preocupado com frequência. Ainda assim, com alguns ajustes na rotina, é possível recuperar o equilíbrio.";
        recomendacoes = [
          "Faça pausas regulares ao longo do dia para respirar e relaxar.",
          "Pratique exercícios físicos, pois ajudam a liberar a tensão acumulada.",
          "Organize suas tarefas por prioridade e evite sobrecarga.",
          "Tente identificar os principais gatilhos do seu estresse e busque formas saudáveis de enfrentá-los."
        ];
      } else {
        resultadoTexto = "Seu nível de estresse está alto, o que pode estar afetando seu bem-estar físico e mental. Talvez você sinta tensão constante, dificuldade para relaxar ou sintomas como irritabilidade, cansaço extremo e problemas de concentração. É importante tomar medidas para aliviar essa sobrecarga antes que ela afete sua saúde.";
        recomendacoes = [
          "Tente reservar um tempo para atividades que te façam bem e aliviem a pressão.",
          "Aprenda técnicas de respiração profunda para ajudar a acalmar a mente.",
          "Se possível, reduza compromissos excessivos e estabeleça limites.",
          "Converse com alguém de confiança ou busque apoio profissional para encontrar estratégias eficazes de enfrentamento."
        ];
      }
    } else {
      if (pontuacaoTotal <= 30) {
        resultadoTexto = "Você possui uma autoestima elevada, o que significa que tem uma visão positiva sobre si mesmo e confia nas suas habilidades. Você se sente seguro em suas decisões e lida bem com desafios, sem se deixar abalar facilmente.";
        recomendacoes = [
          "Continue valorizando suas conquistas e reconhecendo seu progresso.",
          "Cerque-se de pessoas que apoiam e incentivam seu crescimento.",
          "Pratique a autocompaixão, aceitando que ninguém é perfeito.",
          "Continue se desafiando a crescer e aprender novas habilidades."
        ];
      } else if (pontuacaoTotal <= 45) {
        resultadoTexto = "Sua autoestima está em um nível moderado, o que significa que, em alguns momentos, você se sente confiante e seguro, mas em outros pode duvidar do seu valor. Isso pode acontecer por comparação com os outros ou críticas internas.";
        recomendacoes = [
          "Evite se comparar excessivamente com outras pessoas, cada um tem seu próprio ritmo.",
          "Pratique afirmações positivas sobre si mesmo e valorize suas qualidades.",
          "Enfrente desafios sem medo de errar – cada erro é uma oportunidade de aprendizado.",
          "Busque atividades que façam você se sentir bem e realizado."
        ];
      } else {
        resultadoTexto = "Seu nível de autoestima está baixo, o que pode fazer com que você se sinta inseguro, incapaz ou com medo de ser rejeitado. Você pode ter dificuldades em reconhecer suas próprias qualidades e tende a focar mais em suas falhas.";
        recomendacoes = [
          "Liste suas conquistas, por menores que sejam, e relembre o quanto já superou desafios.",
          "Afaste-se de pessoas e ambientes que minam sua confiança.",
          "Invista em autoconhecimento e desenvolvimento pessoal.",
          "Se necessário, busque apoio de um profissional para trabalhar sua autoestima de forma mais profunda."
        ];
      }
    }

    document.querySelector(".teste-bg").innerHTML = `
      <section class="teste-bg">
        <div class="teste container">
          <div class="info-teste">
            <p class="b5">Tipo: <span class="categoria-teste">${testeSelecionado.charAt(0).toUpperCase() + testeSelecionado.slice(1)}</span></p>
            <p class="b5">Pontuação: ${pontuacaoTotal}</p>
          </div>

          <div class="resultado-title">
            <img src="img/icones/meditar.svg" alt="">
            <h2 class="b7">Resultado:</h2>
          </div>

          <div class="resultado-content">
            <p class="resultado b7">${resultadoTexto}</p>

            <ul class="recomendacoes">
              ${recomendacoes.map(reco => `<li class="b6">${reco}</li>`).join('')}
            </ul>
          </div>

          <button class="btn-voltar botao">Voltar</button>
        </div>
      </section>
    `;

    document.querySelector(".btn-voltar").addEventListener("click", () => {
      location.reload(); // Recarrega a página para reiniciar o teste
    });
  }

  carregarPergunta();
});