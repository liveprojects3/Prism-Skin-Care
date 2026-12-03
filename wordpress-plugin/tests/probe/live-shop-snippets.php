<?php
/**
 * TEST RIG ONLY (production-like mode). The two snippets the live shop runs in the "Snippets" plugin,
 * copied verbatim, so the tests exercise the same checkout the shop's customers see:
 *
 *   1. "Shop Checkout Compliance Fields": two REQUIRED fields on the Checkout block.
 *   2. "Out of Stock Products": the add-to-cart button text for unavailable products.
 *
 * They contain no credentials. Loaded by hcp-test-probe.php only when the rig runs with --prod.
 */

defined( 'ABSPATH' ) || exit;

add_action( 'woocommerce_init', function() {

    if ( ! function_exists( 'woocommerce_register_additional_checkout_field' ) ) {
        return;
    }

    woocommerce_register_additional_checkout_field(
        array(
            'id'          => 'shop/industry',
            'label'       => 'Industry',
            'placeholder' => 'Select your industry',
            'location'    => 'order',
            'type'        => 'select',
            'required'    => true,
            'options'     => array(
                array(
                    'value' => 'university',
                    'label' => 'University',
                ),
                array(
                    'value' => 'laboratory-rd',
                    'label' => 'Laboratory R&D',
                ),
                array(
                    'value' => 'licensed-researcher',
                    'label' => 'Licensed Researcher',
                ),
                array(
                    'value' => 'research-institution',
                    'label' => 'Research Institution',
                ),
            ),
        )
    );

    woocommerce_register_additional_checkout_field(
        array(
            'id'            => 'shop/research-confirmation',
            'label'         => 'I confirm that these products are being purchased solely for legitimate research purposes and are not intended for human or veterinary use.',
            'location'      => 'order',
            'type'          => 'checkbox',
            'required'      => true,
            'error_message' => 'You must confirm the research-use requirement before placing your order.',
        )
    );

});

add_filter( 'woocommerce_product_add_to_cart_text', function ( $text, $product ) {
    if ( $product instanceof WC_Product && ! $product->is_in_stock() ) {
        return 'Out of stock';
    }

    return $text;
}, 10, 2 );
