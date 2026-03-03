<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Raizleve - Home</title>
  <link rel="shortcut icon" href="<?php echo get_template_directory_uri(); ?>/favicon.ico" type="image/x-icon">
</head>
<body>
  <header class="header-bg">
    <div class="header container">
      <a href="/home/"><img src="<?php echo get_template_directory_uri(); ?>/img/raizleve-escuro.svg" alt="Raizleve"></a>

      <nav class="nav-header">
        <ul class="nav-header-links">
          <li><a href="/blog/">Blog</a></li>
          <li><button class="btn-recursos-desktop">Recursos <img src="<?php echo get_template_directory_uri(); ?>/img/icones/seta-para-baixo.svg" alt=""></button></li>
        </ul>

        <div class="drop-recursos">
          <ul class="links-recursos">
            <li><a href="/testes/">Testes interativos</a></li>
            <li><a href="/desabafo/">Desabafo anônimo</a></li>
            <li><a href="/habitos/">Hábitos saudáveis</a></li>
          </ul>
        </div>
      </nav>
      
      <div class="nav-header-responsivo">
        <a href="/blog/">Blog</a>
        <button class="btn-recursos-mobile"><img src="<?php echo get_template_directory_uri(); ?>/img/icones/menu.svg" alt="Menu"></button>
      </div>

    </div>
    <div class="linha-header"></div>
    <?php wp_head(); ?>
  </header>

  <div class="drop-recursos-mobile">
    <ul class="links-recursos container">
      <li><a href="/testes/">Testes interativos</a></li>
      <li><a href="/desabafo/">Desabafo anônimo</a></li>
      <li><a href="/habitos/">Hábitos saudáveis</a></li>    
    </ul>
  </div>
