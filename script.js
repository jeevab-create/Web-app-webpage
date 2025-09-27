document.addEventListener('DOMContentLoaded', function () {
    const topics = document.querySelectorAll('.cls-topic');
    const cardsDisplay = document.getElementById('cards-display');
    const cardsData = {
        design: [
            { title: "Design Card 1", description: "Details about Design 1", img: "./images/topics/undraw_Remote_design_team_re_urdx.png" },
            { title: "Design Card 2", description: "Details about Design 2", img: "./images/topics/undraw_Redesign_feedback_re_jvm0.png" },
            { title: "Design Card 3", description: "Details about Design 3", img: "./images/topics/new.png" },
        ],
        marketing: [
            { title: "Marketing Card 1", description: "Details about Marketing 1", img: "./images/topics/undraw_Remote_design_team_re_urdx.png" },
            { title: "Marketing Card 2", description: "Details about Marketing 2", img: "./images/topics/undraw_Redesign_feedback_re_jvm0.png" },
            { title: "Marketing Card 3", description: "Details about Marketing 3", img: "./images/topics/new.png" },
        ],
        finance: [
            { title: "Finance Card 1", description: "Details about Finance 1", img: "./images/topics/undraw_Remote_design_team_re_urdx.png" },
            { title: "Finance Card 2", description: "Details about Finance 2", img: "./images/topics/undraw_Redesign_feedback_re_jvm0.png" },
            { title: "Finance Card 3", description: "Details about Finance 3", img: "./images/topics/new.png" },
        ],
        music: [
            { title: "Music Card 1", description: "Details about Music 1", img: "./images/topics/undraw_Remote_design_team_re_urdx.png" },
            { title: "Music Card 2", description: "Details about Music 2", img: "./images/topics/undraw_Redesign_feedback_re_jvm0.png" },
            { title: "Music Card 3", description: "Details about Music 3", img: "./images/topics/new.png" },
        ],
        education: [
            { title: "Education Card 1", description: "Details about Education 1", img: "./images/topics/undraw_Remote_design_team_re_urdx.png" },
            { title: "Education Card 2", description: "Details about Education 2", img: "./images/topics/undraw_Redesign_feedback_re_jvm0.png" },
            { title: "Education Card 3", description: "Details about Education 3", img: "./images/topics/new.png" },
        ]
    };

    topics.forEach(topic => {
        topic.addEventListener('click', function () {
            topics.forEach(t => t.classList.remove('active')); 
            this.classList.add('active');
            const selectedTopic = this.id;
            displayCards(selectedTopic);
        });
    });

    displayCards('design');

    function displayCards(topic) {
        cardsDisplay.innerHTML = '';
        cardsData[topic].forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.classList.add('cls-innercard');
            cardElement.innerHTML = `<div class="cls-cardheader"><h3>${card.title}</h3><div class="cls-box">4</div></div><p class='cls-primarypara'>${card.description}</p><div class="cls-browseimg"><img src="${card.img}" alt="${card.title}" /></div>`;
            cardsDisplay.appendChild(cardElement);
        });
    }

    document.querySelectorAll('.cls-accheader').forEach(header => {
        header.addEventListener('click', () => {
            const currentlyActive = document.querySelector('.cls-accheader.acc-active');
            if (currentlyActive && currentlyActive !== header) {
                currentlyActive.classList.remove('acc-active');
                currentlyActive.nextElementSibling.style.maxHeight = null;
            }
            header.classList.toggle('acc-active');
        });
    });

    const navLinks = document.querySelectorAll(".cls-headerlist a");
    navLinks.forEach(link => {
        link.addEventListener("click", function (event) {
            event.preventDefault();
            navLinks.forEach(link => link.classList.remove("active"));
            this.classList.add("active");
            const navMenu = this.getAttribute("href").substring(1);
            console.log(navMenu);
            const menu = document.getElementById(navMenu);
            menu.scrollIntoView({ behavior: "smooth" });
        });
    });
});
document.getElementById("currentYear").textContent = new Date().getFullYear();
