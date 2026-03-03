<?php
// Template Name: Testes
?>
<?php get_header(); ?>
  <style>
    .recomendacoes li::before {
      background: url('<?php echo get_template_directory_uri(); ?>/img/icones/verificado.svg');
    }
  </style>
  <main class="apresentacao-bg">
    <div class="apresentacao container">
      <h1 class="b7">Descubra mais sobre seu estado emocional</h1>
      <p class="b5">As vezes o primeiro passo é entender o que estamos sentindo.</p>
    </div>
  </main>

  <article class="teste-introducao-bg">
    <div class="teste-introducao container">
      <h2 class="b7">Como fazer</h2>
      <p class="b6">Os testes disponíveis no site ajudam a identificar sinais de ansiedade, depressão e estresse. Eles não substituem um diagnóstico profissional, mas podem oferecer um direcionamento sobre seu estado emocional.</p>
      <ol class="instrucoes-teste b6">
        <li>Escolha um teste</li>
        <li>Responda com sinceridade</li>
        <li>Envie suas respostas</li>
        <li>Veja o resultado</li>
      </ol>
      <section class="select-teste">
        <label for="tipo-teste">
          <input id="tipo-teste" name="tipo-teste" type="radio" value="ansiedade" checked>
          <span class="custom-radio"></span>
          Ansiedade
        </label>
        <label class="tipos-teste">
          <input id="tipo-teste" name="tipo-teste" type="radio" value="depressao">
          <span class="custom-radio"></span>
          Depressão
        </label>
        <label class="tipos-teste">
          <input id="tipo-teste" name="tipo-teste" type="radio" value="stress">
          <span class="custom-radio"></span>
          Stress
        </label>
        <label class="tipos-teste">
          <input id="tipo-teste" name="tipo-teste" type="radio" value="autoestima">
          <span class="custom-radio"></span>
          Autoestima
        </label>

        <button class="btn-comecar-teste botao">Começar</button>
      </section>
    </div>
  </article>
<?php get_footer(); ?>