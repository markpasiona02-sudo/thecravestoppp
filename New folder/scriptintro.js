/* =========================================
   DROPDOWN NAVIGATION
========================================= */

function toggleNav() {

    const navMenu =
        document.querySelector(".nav-menu");

    navMenu.classList.toggle("active");

}


/* CLOSE DROPDOWN WHEN CLICKING OUTSIDE */

document.addEventListener("click", function(event) {

    const navMenu =
        document.querySelector(".nav-menu");


    if (
        navMenu &&
        !navMenu.contains(event.target)
    ) {

        navMenu.classList.remove("active");

    }

});
