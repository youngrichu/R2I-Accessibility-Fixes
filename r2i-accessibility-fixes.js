/**
 * R2I Accessibility Fixes - JavaScript
 * Fixes accessibility issues to achieve 100% scores
 */

(function($) {
    'use strict';
    
    $(document).ready(function() {
        
        // ==================================================================
        // FIX #1: Add aria-labels to social media icon buttons (Score 79% → 100%)
        // ==================================================================
        
        // Instagram button
        $('a[href*="instagram.com"]').each(function() {
            var $link = $(this);
            if ($link.find('i.fa-instagram-square').length > 0) {
                if (!$link.attr('aria-label')) {
                    $link.attr('aria-label', 'Follow us on Instagram');
                }
                // Add role if missing
                if (!$link.attr('role')) {
                    $link.attr('role', 'button');
                }
            }
        });
        
        // Facebook button
        $('a[href*="facebook.com"]').each(function() {
            var $link = $(this);
            if ($link.find('i.fa-facebook-square').length > 0) {
                if (!$link.attr('aria-label')) {
                    $link.attr('aria-label', 'Follow us on Facebook');
                }
                if (!$link.attr('role')) {
                    $link.attr('role', 'button');
                }
            }
        });
        
        // LinkedIn button
        $('a[href*="linkedin.com"]').each(function() {
            var $link = $(this);
            if ($link.find('i.fa-linkedin-square').length > 0) {
                if (!$link.attr('aria-label')) {
                    $link.attr('aria-label', 'Follow us on LinkedIn');
                }
                if (!$link.attr('role')) {
                    $link.attr('role', 'button');
                }
            }
        });
        
        // YouTube button
        $('a[href*="youtube.com"]').each(function() {
            var $link = $(this);
            if ($link.find('i.fa-youtube-play').length > 0) {
                if (!$link.attr('aria-label')) {
                    $link.attr('aria-label', 'Watch us on YouTube');
                }
                if (!$link.attr('role')) {
                    $link.attr('role', 'button');
                }
            }
        });
        
        // Fix article/media link buttons with role="button" but no text
        $('a[role="button"].pushed').each(function() {
            var $link = $(this);
            if (!$link.attr('aria-label') && $link.text().trim() === '') {
                // Try to get title from nearby heading or use generic label
                var $parent = $link.closest('.tmb');
                var title = $parent.find('h3, h2, .entry-title').first().text().trim();
                if (title) {
                    $link.attr('aria-label', 'Read more about ' + title);
                } else {
                    $link.attr('aria-label', 'Read more about this article');
                }
            }
        });
        
        
        // ==================================================================
        // FIX #2: Add "opens in new tab" notification (Score 50% → 100%)
        // ==================================================================
        
        // Fix mailto links that open in new window/tab
        function fixMailtoLinks() {
            $('a[href^="mailto:"][target="_blank"]').each(function() {
                var $link = $(this);
                var href = $link.attr('href');
                var email = href.replace('mailto:', '');
                
                // Always set a proper aria-label that explicitly mentions new tab/window
                $link.attr('aria-label', 'Send email to ' + email + ' (opens in new tab)');
            });
        }
        
        // Run immediately
        fixMailtoLinks();
        
        // Fix external links opening in new tab
        $('a[href*="cciarts.org"][target="_blank"]').each(function() {
            var $link = $(this);
            if (!$link.attr('aria-label') || $link.attr('aria-label').indexOf('opens') === -1) {
                var linkText = $link.text().trim() || 'Visit CCI Arts';
                $link.attr('aria-label', linkText + ' (opens in new tab)');
            }
        });
        
        // General fix for all external links opening in new tab/window
        $('a[target="_blank"]').each(function() {
            var $link = $(this);
            var currentLabel = $link.attr('aria-label');
            var linkText = $link.text().trim();
            
            // Skip if already has notification or is handled above
            if (currentLabel && (currentLabel.indexOf('opens') > -1 || currentLabel.indexOf('new') > -1)) {
                return;
            }
            
            // Skip if no text and no aria-label
            if (!currentLabel && !linkText) {
                return;
            }
            
            var label = currentLabel || linkText;
            if (label && label.indexOf('opens') === -1) {
                $link.attr('aria-label', label + ' (opens in new tab)');
            }
        });
        
        
        // ==================================================================
        // FIX #3: Add role="presentation" to decorative icons (Score 67% → 100%)
        // ==================================================================
        
        // Social media icons
        $('i.fa-instagram-square, i.fa-facebook-square, i.fa-linkedin-square, i.fa-youtube-play').each(function() {
            $(this).attr({
                'role': 'presentation',
                'aria-hidden': 'true'
            });
        });
        
        // SVG icons that are decorative
        $('svg[part*="icon"]').each(function() {
            if (!$(this).attr('role')) {
                $(this).attr({
                    'role': 'presentation',
                    'aria-hidden': 'true'
                });
            }
        });
        
        // AccessiBe trigger icon
        $('svg[data-testid="base-icon-svg"]').each(function() {
            var $parent = $(this).closest('[aria-label]');
            if ($parent.length > 0) {
                // Parent has label, so icon is decorative
                $(this).attr({
                    'role': 'presentation',
                    'aria-hidden': 'true'
                });
            }
        });
        
        
        // ==================================================================
        // FIX #4: Add proper landmarks (Score 50% → 100%)
        // ==================================================================
        
        // Fix main content wrapper
        var $pageWrapper = $('.page-wrapper');
        if ($pageWrapper.length > 0 && !$pageWrapper.attr('role') && $pageWrapper[0].tagName !== 'MAIN') {
            $pageWrapper.attr({
                'role': 'main',
                'aria-label': 'Main content'
            });
        }
        
        // Alternative: wrap sections-container in main tag if needed
        var $sectionsContainer = $('#sections-container, .sections-container').first();
        if ($sectionsContainer.length > 0 && !$sectionsContainer.parent('main').length) {
            // Check if not already in a main element
            if ($sectionsContainer.closest('main').length === 0 && $sectionsContainer.closest('[role="main"]').length === 0) {
                $sectionsContainer.attr('role', 'main');
            }
        }
        
        // Ensure footer has proper role
        $('footer#colophon, footer.site-footer').each(function() {
            var $footer = $(this);
            if (!$footer.attr('role')) {
                $footer.attr('role', 'contentinfo');
            }
        });
        
        
        // ==================================================================
        // ADDITIONAL FIX: Ensure all Font Awesome icons are decorative
        // ==================================================================
        
        $('i[class*="fa-"]').each(function() {
            var $icon = $(this);
            var $parent = $icon.parent();
            
            // If parent has text or aria-label, icon is decorative
            if ($parent.text().trim().length > 0 || $parent.attr('aria-label')) {
                $icon.attr({
                    'role': 'presentation',
                    'aria-hidden': 'true'
                });
            }
        });
        
        
        // ==================================================================
        // Mutation Observer for dynamically added elements
        // ==================================================================
        
        // Create a mutation observer to watch for new elements
        var observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
                if (mutation.type === 'childList') {
                    mutation.addedNodes.forEach(function(node) {
                        if (node.nodeType === 1) { // Element node
                            var $node = $(node);
                            
                            // Check if the added node or its children contain mailto links
                            var $mailtoLinks = $node.find('a[href^="mailto:"][target="_blank"]');
                            if ($node.is('a[href^="mailto:"][target="_blank"]')) {
                                $mailtoLinks = $mailtoLinks.add($node);
                            }
                            
                            // Fix any mailto links found
                            $mailtoLinks.each(function() {
                                var $link = $(this);
                                var href = $link.attr('href');
                                var email = href.replace('mailto:', '');
                                $link.attr('aria-label', 'Send email to ' + email + ' (opens in new tab)');
                            });
                        }
                    });
                }
            });
        });
        
        // Start observing
        observer.observe(document.body, {
            childList: true,
            subtree: true
        });
        
        
        // ==================================================================
        // Delayed execution for late-loading elements
        // ==================================================================
        
        // Run fixes again after a delay to catch late-loading elements
        setTimeout(function() {
            fixMailtoLinks();
        }, 2000);
        
        // Run fixes again after an even longer delay
        setTimeout(function() {
            fixMailtoLinks();
        }, 5000);
        
        
        // ==================================================================
        // Console log for debugging (remove in production if needed)
        // ==================================================================
        
        console.log('R2I Accessibility Fixes loaded and applied');
        
    });
    
})(jQuery);
