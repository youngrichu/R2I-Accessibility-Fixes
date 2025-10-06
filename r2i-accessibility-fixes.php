<?php
/**
 * Plugin Name: R2I Accessibility Fixes
 * Plugin URI: https://r2i-lab.org
 * Description: Fixes accessibility issues identified in the audit report to achieve 100% scores
 * Version: 1.0.0
 * Author: Habtamu
 * Author URI: https://github.com/youngrichu
 * License: GPL v2 or later
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
    exit;
}

class R2I_Accessibility_Fixes {
    
    public function __construct() {
        // Enqueue scripts and styles
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));
    }
    
    public function enqueue_assets() {
        // Only load on frontend
        if (!is_admin()) {
            // Enqueue JavaScript fixes
            wp_enqueue_script(
                'r2i-accessibility-js',
                plugin_dir_url(__FILE__) . 'r2i-accessibility-fixes.js',
                array('jquery'),
                '1.0.0',
                true
            );
            
            // Enqueue CSS fixes
            wp_enqueue_style(
                'r2i-accessibility-css',
                plugin_dir_url(__FILE__) . 'r2i-accessibility-fixes.css',
                array(),
                '1.0.0'
            );
        }
    }
}

// Initialize the plugin
new R2I_Accessibility_Fixes();
