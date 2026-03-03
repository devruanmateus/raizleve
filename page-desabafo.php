<?php
// Template Name: Desabafo
?>
<?php get_header(); ?>
  <main class="introducao-desabafo-bg">
    <div class="introducao-desabafo container">
      <h1 class="b7">Converse com Alivio: seu apoio emocional online</h1>
      <p class="b5">Sinta-se ouvido e acolhido. Nosso chatbot oferece conselhos amigáveis para ajudar a lidar com ansiedade, tristeza e momentos difíceis.</p>
    </div>
  </main>

  <section class="ai-container-bg">
    <div class="ai-container container">
      <div class="chat" id="chat-desabafo">
        <p class="response-desabafo">Olá, como posso ajudá-lo(a)?</p>
      </div>

      <div class="sendmessage-area">
        <textarea class="message" id="desabafo" rows="1" cols="40" placeholder="Digite o que você gostaria de falar..."></textarea>
        <button onclick="sendMessageDesabafo()" class="btn-desabafo botao">Enviar</button>
      </div>
    </div>
  </section>
<script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<?php get_footer(); ?>