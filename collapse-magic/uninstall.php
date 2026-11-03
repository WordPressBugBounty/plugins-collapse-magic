<?php

/**
 * Remove Collapse Magic settings when the plugin is uninstalled.
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

delete_option( 'claps_options' );