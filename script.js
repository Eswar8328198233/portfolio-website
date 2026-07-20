const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");

navButtons.forEach(button => {

    button.addEventListener("click", () => {

        const targetPage = button.getAttribute("data-page");

        // Remove active navigation
        navButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate clicked navigation
        button.classList.add("active");

        // Hide every page
        pages.forEach(page => {
            page.classList.remove("active-page");
        });

        // Show selected page
        document
            .getElementById(targetPage)
            .classList
            .add("active-page");

    });

});


/* ==================================
   CONTACT FORM
================================== */

const contactForm =
    document.getElementById(
        "contactForm"
    );


if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function (event) {

            event.preventDefault();


            const name =
                document
                    .getElementById(
                        "fullName"
                    )
                    .value
                    .trim();


            const email =
                document
                    .getElementById(
                        "email"
                    )
                    .value
                    .trim();


            const subject =
                document
                    .getElementById(
                        "subject"
                    )
                    .value
                    .trim();


            const message =
                document
                    .getElementById(
                        "message"
                    )
                    .value
                    .trim();


            const emailBody =
                `Hello Eswar,

My name is ${name}.

${message}

You can contact me at:
${email}`;


            const mailtoLink =
                "mailto:" +
                "eswarkanamarlapudi45@gmail.com" +
                "?subject=" +
                encodeURIComponent(
                    subject
                ) +
                "&body=" +
                encodeURIComponent(
                    emailBody
                );


            window.location.href =
                mailtoLink;

        }
    );

}
/* ==================================
   PROJECT FILTERING
================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(
        ".portfolio-project-card"
    );


filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        function () {

            const filter =
                this.getAttribute(
                    "data-filter"
                );


            /* ACTIVE BUTTON */

            filterButtons.forEach(btn => {

                btn.classList.remove(
                    "active-filter"
                );

            });

            this.classList.add(
                "active-filter"
            );


            /* FILTER PROJECTS */

            projectCards.forEach(card => {

                const category =
                    card.getAttribute(
                        "data-category"
                    );


                if (
                    filter === "all" ||
                    category === filter
                ) {

                    card.classList.remove(
                        "hide-project"
                    );

                }

                else {

                    card.classList.add(
                        "hide-project"
                    );

                }

            });

        }
    );

});