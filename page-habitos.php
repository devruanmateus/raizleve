<?php
// Template Name: Hábitos
?>
<?php get_header(); ?>
  <main class="habits-bg">
    <div class="habits-content container">
      <h1 class="b7">Hábitos saudáveis</h1>

      <div class="ai-container-bg">
          <div class="ai-container container">
            <div class="chat" id="chat-habits">
              <p class="response-habits">Olá, estou aqui para te ajudar a organizar sua rotina! Me conte um pouco sobre seu dia a dia.</p>
            </div>

            <div class="sendmessage-area">
              <textarea class="message" id="habits" rows="1" cols="40" placeholder="Descreva seu dia a dia"></textarea>
              <button onclick="sendMessageHabits()" class="btn-habits botao">Enviar</button>
            </div>
          </div>
        </div>
      </div>

      <ul class="lista-textos lista-habitos container">
        
      </ul>
    </div>

  </main>

  <script>
    function carregarFrases() {
      habitos.forEach(habito => {
        const li = document.createElement('li');
        li.classList.add('habits-container');

        const img = document.createElement('img');
        img.src = '<?php echo get_template_directory_uri(); ?>/img/icones/psychiatry.svg';

        const p = document.createElement('p');
        p.classList.add('habit', 'b7');
        p.textContent = habito.texto;

        const cite = document.createElement('cite');
        cite.classList.add('autor', 'b6');
        cite.textContent = habito.desc;

        li.appendChild(img);
        li.appendChild(p);
        li.appendChild(cite);
        listaHabitos.appendChild(li);
      });
    }
  </script>
  <script src="https://cdn.jsdelivr.net/npm/marked/marked.min.js"></script>
<?php get_footer(); ?>