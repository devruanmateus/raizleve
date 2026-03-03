<?php
// Template Name: Home
?>
<?php get_header(); ?>
  <main class="introducao-bg">
    <div class="introducao container">
      <h1 class="b7">Espaço seguro para aliviar o peso da mente.</h1>
      <p class="b6">Um espaço para desabafar, refletir e encontrar alívio. Cada palavra compartilhada, cada pensamento expresso, é um passo para a leveza que você merece.</p>
      <a href="/desabafo" class="botao">Converse com Alívio</a>
    </div>
  </main>

  <article aria-label="Sobre nós" class="quem-somos-bg">
    <div class="quem-somos container">
      <h2 class="b7">Quem somos nós</h2>
      <div class="caixa-quem-somos">
        <p class="b7">Somos um grupo de estudantes cursando técnico de informática. Este projeto nasceu como parte do nosso Trabalho de Conclusão de Curso (TCC), com o propósito de criar um espaço seguro e acessível para pessoas que enfrentam momentos difíceis, como ansiedade e depressão.</p>
        <p class="b7">Acreditamos que, muitas vezes, expressar o que sentimos pode ser um primeiro passo para aliviar a mente e encontrar conforto. Seja bem-vindo(a)! 💙</p>
      </div>
    </div>
  </article>

  <section aria-label="Recursos" class="sobre-recursos-bg">
    <div class="sobre-recursos container">
      <h2 class="b7">Sobre nossos recursos</h2>
      <div class="lista-recursos">
        <div class="info-recursos">
          <span class="b7">1</span>
          <div class="desc-recursos">
            <h3 class="b7">Descubra seu estado emocional</h3>
            <p class="b7">Faça testes rápidos para entender melhor suas emoções, níveis de estresse e ansiedade. Um jeito simples de refletir sobre seu estado emocional.</p>
          </div>
        </div>
        <div class="info-recursos">
          <span class="b7">2</span>
          <div class="desc-recursos">
            <h3 class="b7">Desabafe</h3>
            <p class="b7">Um espaço anônimo para você soltar os sentimentos presos no peito e receber conselhos. Não há julgamentos, apenas um lugar seguro para aliviar a mente.</p>
          </div>
        </div>
        <div class="info-recursos">
          <span class="b7">3</span>
          <div class="desc-recursos">
            <h3 class="b7">Hábitos saudáveis</h3>
            <p class="b7">Tenha acesso a uma coleção de hábitos saudáveis que contribuem para uma melhor qualidade de vida e seja orientado de como encaixar na sua rotina.</p>
          </div>
        </div>
        <div class="info-recursos">
          <span class="b7">4</span>
          <div class="desc-recursos">
            <h3 class="b7">Conteúdos e Blog</h3>
            <p class="b7">Artigos sobre saúde mental, bem-estar e autoconhecimento. Dicas, informações e reflexões para ajudar você no dia a dia.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section aria-label="Posts recentes" class="posts-recentes-bg">
    <div class="posts-recentes container">
      <h2 class="b1">Posts recentes</h2>
      <ul class="lista-posts">
      <?php 
          // Query para pegar os posts mais recentes
          $args = array(
            'posts_per_page' => 4,
            'post_status' => 'publish' 
          );
          $recent_posts = new WP_Query($args);

          // Verifica se há posts e exibe
          if ($recent_posts->have_posts()) :
            while ($recent_posts->have_posts()) : $recent_posts->the_post();
        ?>
        <li class="posts">
          <div class="imagem-post"><img src="<?php the_field('img_thumb_post'); ?>" alt="<?php the_field('alt_imagem'); ?>"></div>
          <div class="posts-info">
            <a class="titulo-post b7" href="<?php the_permalink(); ?>"><?php the_title(); ?></a>
            <p class="data-post b5"><span class="mes"><?php the_time('M') ?></span> - <span class="dia"><?php the_time('d') ?></span>, <span class="ano"><?php the_time('Y') ?></span></p>

            <a href="<?php the_permalink(); ?>" class="ler-mais">Ler mais <img src="<?php echo get_template_directory_uri(); ?>/img/icones/seta-para-direita.svg" alt="Ler mais"></a>
          </div>
        </li>
        <?php endwhile; wp_reset_postdata(); ?>
        <?php else : ?>
          <li><p class="b1">Não há posts recentes.</p></li>
        <?php endif; ?>
      </ul>
    </div>
  </section>

  <article class="motivacao-bg">
      <div class="imagem-motivacao">
        <img src="<?php echo get_template_directory_uri(); ?>/img/fotos/montanhas.jpg" alt="Homem no topo da montanha">
      </div>
      <div class="citacao-bg">
        <div class="citacao-content">
          <img src="<?php echo get_template_directory_uri(); ?>/img/icones/citacao.svg" alt="Aspas">
          <blockquote class="citacao b7">
            Quando você se sente fraco, é o momento em que você está mais perto de descobrir o quão forte você realmente é.
          </blockquote>
          <cite class="autor-citacao b5">~ David Goggins</cite>
        </div>
      </div>
  </article>
<?php get_footer(); ?>