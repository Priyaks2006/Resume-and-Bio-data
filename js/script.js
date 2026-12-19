$(function () {
  $("#year").text(new Date().getFullYear());

  $(".menu-toggle").on("click", function () {
    const isOpen = $(".nav-links").hasClass("open");
    $(".nav-links").toggleClass("open");
    $(this).attr("aria-expanded", String(!isOpen));
    $(this).text(isOpen ? "☰" : "✕");
  });

  $("#printPage").on("click", function () {
    window.print();
  });
});
