$(document).ready(function() {

    // Slider otomatis
    let slides = $(".slide");
    let index = 0;

    function showSlide() {
        slides.removeClass("active");
        slides.eq(index).addClass("active");
        index = (index + 1) % slides.length;
    }
    setInterval(showSlide, 3000);

    // Validasi Form Kontak
    $("#contactForm").submit(function(event) {
        event.preventDefault();
        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        if (name === "" || email === "") {
            alert("Harap isi semua field!");
        } else {
            alert("Form berhasil dikirim!");
        }
    });

    // Modal Popup
    $("#btnContact").click(function() {
        $("#modal").fadeIn();
    });
    $(".close").click(function() {
        $("#modal").fadeOut();
    });

    // Smooth Scrolling
    $("nav a").click(function(event) {
        if (this.hash !== "") {
            event.preventDefault();
            $("html, body").animate({
                scrollTop: $(this.hash).offset().top
            }, 800);
        }
    });

});
