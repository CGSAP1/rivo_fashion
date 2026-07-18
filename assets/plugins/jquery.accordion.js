(function($) {
    $.fn.simpleAccordion = function(options) {
        var settings = $.extend({
            speed: 300,
            closeOthers: true,
            headerClass: '.accordion-header',
            contentClass: '.accordion-content'
        }, options);

        return this.each(function() {
            var container = $(this);
            var headers = container.find(settings.headerClass);
            var contents = container.find(settings.contentClass);

            contents.hide();
            headers.removeClass('active');

            headers.on('click', function() {
                var header = $(this);
                var content = header.next(settings.contentClass);

                if (settings.closeOthers) {
                    headers.not(header).removeClass('active');
                    contents.not(content).slideUp(settings.speed);
                }

                if (content.is(':visible')) {
                    content.slideUp(settings.speed);
                    header.removeClass('active');
                } else {
                    content.slideDown(settings.speed);
                    header.addClass('active');
                }
            });
        });
    };
})(jQuery);