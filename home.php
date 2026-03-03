<?php 
// Template Name: Blog
?>

<?php get_header(); ?>
  <main class="blog-bg">
    <div class="blog-posts container">
      <h1 class="blog-title b7">Blog</h1>

      <ul class="blog-list">
      <?php if ( have_posts() ) : while ( have_posts() ) : the_post(); ?>
        <li class="blog-post">
          <a href="<?php the_permalink(); ?>" class="thumb-post"><img src="<?php the_field('img_thumb_post'); ?>" alt="<?php the_field('alt_imagem'); ?>"></a>
          <div class="post-info">
            <a href="<?php the_permalink(); ?>" class="title-post b7"><?php the_title() ?></a>
            <p class="desc-post b6"><?php the_field('texto_desc_post'); ?></p>
            <p class="data-post b5"><span class="dia"><?php the_time('d'); ?></span>, <span class="mes"><?php the_time('F'); ?></span> de <span class="ano"><?php the_time('Y'); ?></span></p>
            <a href="<?php the_permalink(); ?>" class="botao">Ler mais</a>
          </div>
        </li>
      <?php endwhile; ?>
      </ul>
      <?php else: endif; ?>
      <div class="nav-posts">
        <?php if (have_posts()) : ?>
          <div class="paginacao">
              <!-- Botão para próxima página -->
              <?php if (get_next_posts_link()) : ?>
                  <?php next_posts_link('<button class="avancar-pagina">></button>'); ?>
              <?php endif; ?>

              <!-- Botão para página anterior -->
              <?php if (get_previous_posts_link()) : ?>
                  <?php previous_posts_link('<button class="retornar-pagina"><</button>'); ?>
              <?php endif; ?>
          </div>
          <?php endif; ?>
      </div>
    </div>

  </main>
<?php get_footer(); ?>