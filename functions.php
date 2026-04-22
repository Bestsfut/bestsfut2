<?php

if (!defined('ABSPATH')) {
    exit;
}

function bestsgoal_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('custom-logo');
    add_theme_support(
        'html5',
        array(
            'search-form',
            'comment-form',
            'comment-list',
            'gallery',
            'caption',
            'style',
            'script',
        )
    );
}
add_action('after_setup_theme', 'bestsgoal_theme_setup');

function bestsgoal_theme_assets() {
    wp_enqueue_style(
        'bestsgoal-google-fonts',
        'https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Manrope:wght@400;500;700;800&display=swap',
        array(),
        null
    );

    wp_enqueue_style(
        'bestsgoal-main',
        get_template_directory_uri() . '/assets/css/main.css',
        array('bestsgoal-google-fonts'),
        '1.0.0'
    );

    wp_enqueue_script(
        'bestsgoal-main',
        get_template_directory_uri() . '/assets/js/main.js',
        array(),
        '1.0.0',
        true
    );
}
add_action('wp_enqueue_scripts', 'bestsgoal_theme_assets');
