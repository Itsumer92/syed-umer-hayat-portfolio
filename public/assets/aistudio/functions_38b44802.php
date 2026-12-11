<?php
if ( ! defined( 'ABSPATH' ) ) exit;

define( 'SYEDCORE_VERSION', '1.0.0' );
define( 'SYEDCORE_DIR', get_template_directory() );
define( 'SYEDCORE_URI', get_template_directory_uri() );

require_once SYEDCORE_DIR . '/inc/theme-setup.php';
require_once SYEDCORE_DIR . '/inc/custom-post-types.php';
require_once SYEDCORE_DIR . '/inc/meta-boxes.php';
require_once SYEDCORE_DIR . '/inc/rest-api.php';
require_once SYEDCORE_DIR . '/inc/admin-dashboard.php';

function syedcore_enqueue_assets() {
    wp_enqueue_style( 'syedcore-main', SYEDCORE_URI . '/assets/css/main.css', [], SYEDCORE_VERSION );
    wp_enqueue_script( 'syedcore-navigation', SYEDCORE_URI . '/assets/js/navigation.js', [], SYEDCORE_VERSION, true );
    wp_enqueue_script( 'syedcore-scroll-reveal', SYEDCORE_URI . '/assets/js/scroll-reveal.js', [], SYEDCORE_VERSION, true );
    
    if ( is_front_page() && ! wp_is_mobile() ) {
        wp_enqueue_script( 'syedcore-hero-3d', 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js', [], '0.160.0', true );
        wp_enqueue_script( 'syedcore-hero-3d-init', SYEDCORE_URI . '/assets/js/hero-3d.js', [ 'syedcore-hero-3d' ], SYEDCORE_VERSION, true );
    }
}
add_action( 'wp_enqueue_scripts', 'syedcore_enqueue_assets' );

function syedcore_register_pattern_categories() {
    register_block_pattern_category( 'syedcore/sections', [ 'label' => __( 'SYEDCORE Sections', 'syedcore' ) ] );
}
add_action( 'init', 'syedcore_register_pattern_categories' );