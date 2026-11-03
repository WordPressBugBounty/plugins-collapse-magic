/* Collapse-Magic */

(function ($) {
    'use strict';

    // Decode numeric icon entities without parsing HTML.
    function iconText(value) {
        return String(value).replace(
            /&#(x[0-9a-f]+|[0-9]+);/gi,
            function (entity, code) {
                var hex = code.charAt(0).toLowerCase() === 'x';
                var point = parseInt(
                    hex ? code.slice(1) : code,
                    hex ? 16 : 10
                );

                if (
                    point < 1 ||
                    point > 0x10FFFF ||
                    (point >= 0xD800 && point <= 0xDFFF)
                ) {
                    return '';
                }

                return String.fromCodePoint(point);
            }
        );
    }

    var contentId = 0;

    $('.claps-toggle-text').each(function () {
        var $block = $(this);
        var $inner = $block.children('.claps-text-inner').first();
        var innerId = $inner.attr('id');

        // Give the content a unique ID for aria-controls.
        if (!innerId) {
            do {
                innerId = 'claps-content-' + (++contentId);
            } while (document.getElementById(innerId));

            $inner.attr('id', innerId);
        }

        var expandTitle = $block.data('title') ?? 'Expand To Read More';
        var collapseTitle = $block.data('swaptitle') ?? 'Collapse To Read Less';
        var expandIcon = $block.data('icon') ?? '&#9660;';
        var collapseIcon = $block.data('swapicon') ?? '&#9650;';
        var toggleAbove = $block.data('above') ?? 1;

        var $wrapper = $('<div>', {
            class: 'claps-text-expand-button'
        });

        // A native button supports keyboard activation.
        var $button = $('<button>', {
            type: 'button',
            class: 'claps-text-collapse-button',
            'aria-expanded': 'false',
            'aria-controls': innerId
        }).appendTo($wrapper);

        // Update the visible label and accessible expanded state.
        function updateLabel(expanded) {
            var title = expanded ? collapseTitle : expandTitle;
            var icon = expanded ? collapseIcon : expandIcon;

            $button.attr(
                'aria-expanded',
                expanded ? 'true' : 'false'
            );

            // Prevent interaction with content while collapsed.
            $inner.prop('inert', !expanded);

            $button.empty().append(
                $('<span>', {
                    class: 'claps-text-toggle-icon',
                    'aria-hidden': 'true'
                }).text(iconText(icon)),
                document.createTextNode(' ' + String(title))
            );
        }

        updateLabel($inner.hasClass('claps-text-toggle-expanded'));

        if (toggleAbove === 1) {
            $block.prepend($wrapper);
        } else {
            $block.append($wrapper);
        }

        $button.on('click', function (e) {
            e.preventDefault();
            e.stopPropagation();

            $inner.toggleClass(
                'claps-text-toggle-expanded claps-text-toggle-collapsed'
            );

            var expanded = $inner.hasClass('claps-text-toggle-expanded');

            updateLabel(expanded);

            // Return to the block after collapsing from below.
            if (!expanded && toggleAbove !== 1) {
                $('html, body').animate({
                    scrollTop: $block.offset().top - 150
                }, 800);
            }
        });
    });

})(jQuery);

