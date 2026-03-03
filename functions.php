<?php
function register_scripts() {
  wp_register_script('habitos', get_template_directory_uri() . '/js/habitos.js', [], false, true);
	wp_register_script('testes', get_template_directory_uri() . '/js/teste.js', [], false, true);
	wp_register_script('script', get_template_directory_uri() . '/js/script.js', ['habitos', 'testes'], false, true);
	
	wp_enqueue_script('script');
}
add_action('wp_enqueue_scripts', 'register_scripts');

function register_styles() {
	wp_register_style('website_style', get_template_directory_uri() . '/style.css', [], false, false);

	wp_enqueue_style('website_style'); // Carrega os estilos
}
add_action('wp_enqueue_scripts', 'register_styles'); // Gancho e Função

// Funções para Limpar o Header
remove_action('wp_head', 'rsd_link');
remove_action('wp_head', 'wlwmanifest_link');
remove_action('wp_head', 'start_post_rel_link', 10, 0 );
remove_action('wp_head', 'adjacent_posts_rel_link_wp_head', 10, 0);
remove_action('wp_head', 'feed_links_extra', 3);
remove_action('wp_head', 'wp_generator');
remove_action('wp_head', 'print_emoji_detection_script', 7);
remove_action('admin_print_scripts', 'print_emoji_detection_script');
remove_action('wp_print_styles', 'print_emoji_styles');
remove_action('admin_print_styles', 'print_emoji_styles');

?>

