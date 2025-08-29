
  function enterSite() {
    const landing = document.getElementById('landing-page');
    const main = document.getElementById('main-content');

    landing.classList.remove('show');
    landing.classList.add('hidden');

    setTimeout(() => {
      main.classList.remove('hidden');
      main.classList.add('show');
    }, 1000); // Match with CSS transition time (1s)
  }


$(document).ready(function () {
    // Logo
    var $logo = $('#logo');
    var $hellologo = $('#helloworld');

    // Show/hide logo on first load depending on hash
    if (location.href.indexOf("#") != -1) {
        if (location.href.substr(location.href.indexOf("#")) != '#about') {
            $logo.show();
        } else {
            $hellologo.show();
        }
    }

    // Show logo on tab click
    $('#tab-container .tab a').click(function () {
        $logo.slideDown('slow');
        $hellologo.slideUp('slow');
    });

    // Hide logo on About tab click
    $('#tab-about').click(function () {
        $logo.slideUp('slow');
        $hellologo.slideDown('slow');
    });

    // Animate skill meters (for Resume tab)
    function animMeter() {
        $(".meter > span").each(function () {
            $(this)
                .data("origWidth", $(this).width())
                .width(0)
                .animate({
                    width: $(this).data("origWidth")
                }, 1200);
        });
    }
    animMeter();

    // Initialize EasyTabs
    $('#tab-container').easytabs({
        animate: true,
        updateHash: true,
        transitionIn: 'slideDown',
        transitionOut: 'slideUp',
        animationSpeed: 800,
        tabActiveClass: 'active'
    }).bind('easytabs:midTransition', function (event, $clicked, $targetPanel) {
        // Animate meters only when switching to the Resume tab
        if ($targetPanel.selector == '#resume') {
            animMeter();
        }

        // You could add custom behavior when switching to the Contacts tab (Friends)
        if ($targetPanel.selector == '#contacts') {
            // Example: console.log("Viewing friends tab");
        }
    });
});
