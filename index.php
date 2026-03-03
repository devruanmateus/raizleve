<?php get_header(); ?>

<?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
  <main class="artigo-bg">
    <div class="container">
      <article class="artigo">
        <div class="cabecario-artigo">
          <h1 class="title-artigo b7"><?php the_title(); ?></h1>
          <div class="info-artigo">
            <p class="cabecario-data-artigo b5"><span class="dia"><?php the_time('d'); ?></span>/<span class="mes"><?php the_time('m'); ?></span>/<span class="ano"><?php the_time('Y'); ?></span></p>
            <div class="tempo-leitura">
              <img src="<?php echo get_template_directory_uri(); ?>/img/icones/ebook.svg" alt="">
              <p class="b5"><span class="minutos"><?php the_field('tempo_leitura'); ?></span> minutos para ler</p>
            </div>
          </div>
          <div class="desc-artigo">
            <p class="b6"><?php the_field('texto_desc_post'); ?></p>
          </div>
        </div>
        <div class="imagem-artigo">
          <img src="<?php the_field('img_thumb_post'); ?>" alt="<?php the_field('alt_imagem'); ?>">
        </div>

        <div class="artigo-content">
          <?php the_content(); ?>
        </div>
      </article>
    </div>
  </main>
<?php endwhile; else: ?>

  <section class="artigo-content container">
		<h2 class="b7">Página não encontrada.</h2>
	</section>

<?php endif; ?>

<?php get_footer(); ?>