$(document).ready(function() {
    // 1. Team Carousel (Slick)
    var teamContainer = $('#teamCarouselRoot');
    if (teamContainer.length) {
        var slickContainer = teamContainer.find('.team-carousel');
        if (slickContainer.length === 0) {
            slickContainer = $('<div class="team-carousel"></div>');
            teamContainer.find('.professional-card').each(function() {
                slickContainer.append($(this).clone(true));
            });
            teamContainer.empty().append(slickContainer);
        }
        slickContainer.slick({
            dots: true,
            arrows: true,
            infinite: true,
            speed: 500,
            slidesToShow: 1,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 4000
        });
    }

    // 2. Accordion for Our Story, Mission, Vision
    $('.accordion-section').each(function() {
        $(this).simpleAccordion({
            speed: 400,
            closeOthers: true,
            headerClass: '.accordion-header',
            contentClass: '.accordion-content'
        });
    });

    // 3. Accordion for FAQ items
    $('.faq-accordion .accordion-item').each(function() {
        $(this).simpleAccordion({
            speed: 300,
            closeOthers: true,
            headerClass: '.accordion-header',
            contentClass: '.accordion-content'
        });
    });

    //code for Index page
    let modal = document.getElementById("modalLogin");

    let buttons = document.getElementsByClassName("header-log-in");
    let button = buttons[0];

    let closeBtns = document.getElementsByClassName("close-modal");
    let closeBtn = closeBtns[0];

    button.onclick = function(){
        modal.style.display = "block";
    };
    closeBtn.onclick = function() {
        modal.style.display = "none";
    };
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        };
    };

        $("#loginContent").validate({
            rules:{
                username:{
                    required:true,
                    maxlength: 10,
                    minlength:2,
                },
                password:{
                    required: true,
                    maxlength:8,
                },
            },
            messages:{
                username:{
                    required: "Username is required",
                    minlength: "Minimum length is 2 characters",
                    maxlength: "Maximum length is 10 characters",
                },
                password:{
                    required:"A password is required",
                    minlength: "Password must be at least 8 characters",
                },
            },
        });
        $(".email").validate({
            rules:{
                footerEmail:{
                    required: true,
                    email:true,    
                },
            },
            messages:{
                footerEmail:{
                    required: "A valid email is required.",
                    email: "Please enter a valid email address."
                }
            },
        });

        const allSections = $("#sectionThreeContent, #saleSection, #newSection, #accSection")
        $("#saleButton").click(function(){
            allSections.hide();
            $("#saleSection").show();
        });
        $("#hotButton").click(function(){
            allSections.hide();
            $("#sectionThreeContent").show();
        });
        $("#newButton").click(function(){
            allSections.hide();
            $("#newSection").show();
        });
        $("#accButton").click(function(){
            allSections.hide();
            $("#accSection").show();
        });

        //countdown timer
        const countdownDays = 6;
        const releaseDay = new Date().getTime() + (countdownDays * 24 * 60 * 60 * 1000);

        function countdownMath(){
            const current = new Date().getTime();
            const future = releaseDay - current;

            if (future <= 0){
                clearInterval(timerInterval);
                $(".countdown").hide();
                $("#countdownEnd").show();
                return;
            };
        
         const days = Math.floor(future / (1000*60*60*24));
         const hours = Math.floor((future % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
         const minutes = Math.floor((future % (1000 * 60 * 60)) / (1000 * 60));

         $("#days").text(String(days).padStart(2, "0"));
         $("#hours").text(String(hours).padStart(2,"0"));
         $("#minutes").text(String(minutes).padStart(2, "0"));
        };

        countdownMath();

         const timerInterval = setInterval(countdownMath, 1000);

         //feedback carousel

         const feedbackButtons = $(".arrow-right, .arrow-left");
         const feedbackDiv = $("#emilyFeedback, #sarahFeedback, #oliviaFeedback");

            let currentIndex = 1;

            feedbackDiv.eq(currentIndex).css('background-color', 'black');

            feedbackButtons.click(function(){
                if ($(this).hasClass('arrow-right')){
                    if (currentIndex < feedbackDiv.length - 1)
                        currentIndex++;
                } else{
                    if (currentIndex > 0) 
                        currentIndex--;
                }

                feedbackDiv.css('background-color', '');
                
                feedbackDiv.eq(currentIndex).css('background-color', '#C2EFD4');
            });

















//contact page
        const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    let valid = true;

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const message = document.getElementById("message");

    const errors = document.querySelectorAll(".error");

    errors.forEach(error => error.textContent = "");

    //-----Name Validation-----
    if(name.value.trim().length < 3){
        errors[0].textContent =
        "enter your full name";
        valid = false;
    }

    //-------Email Validation-------
    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email.value)){
        errors[1].textContent =
        "Enter a valid email address";
        valid = false;
    }

    //------- Phone number-----
    const phonePattern =
    /^[0-9+\-\s]{10,15}$/;

    if(!phonePattern.test(phone.value)){
        errors[2].textContent =
        "Enter a valid phone number";
        valid = false;
    }

    //-------Message Validation-------
    if(message.value.trim().length < 10){
        errors[3].textContent =
        "Message must be at least 10 characters";
        valid = false;
    }

    if(valid){

        document.getElementById("success")
        .textContent =
        "Message sent successfully!";

        form.reset();
    }

});
    
});