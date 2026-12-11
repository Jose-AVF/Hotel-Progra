$(document).ready(function () {

  // Mostrar y ocultar el botón dependiendo el scroll
    $(window).on("scroll", function () {
    if ($(this).scrollTop() > 200) {
        $("#btn-subir").fadeIn();
    } else {
        $("#btn-subir").fadeOut();
    }
    });

  // Al hacer clic, sube suavemente hasta el header
    $("#btn-subir").on("click", function () {
    $("html, body").animate({
        scrollTop: $("header").offset().top
    }, 200); // 200 ms de duración
    });


  // Abrir el login al hacer clic en el enlace
    $("#abrirLogin").on("click", function (e) {
    e.preventDefault();                 // evita que el enlace salte
    $("#login").fadeIn(200);
    $("body").css("overflow", "hidden"); // bloquea el scroll de fondo
    $("#usuario").trigger("focus");
    });

  // Función para cerrar y limpiar
    function cerrarLogin() {
    $("#login").fadeOut(200);
    $("body").css("overflow", "");
    $("#formLogin")[0].reset();
    $("#error").addClass("d-none").text("");
    }

  // Cancelar
    $("#btnCancelar").on("click", cerrarLogin);

  // Ingresar
    $("#formLogin").on("submit", function (e) {
    e.preventDefault();

    const usuario = $("#usuario").val().trim();
    const clave   = $("#clave").val().trim();

    if (usuario === "" || clave === "") {
        $("#error")
        .removeClass("d-none")
        .addClass("text-danger")
        .text("Debe llenar todos los campos");
    return;
    }

    // Todo lleno: ir a otra página
    window.location.href = "../html/dashboard.html";
    });

});