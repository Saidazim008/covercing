function toggleMenu() {
    const nav = document.querySelector('header ul');
    const btns = document.querySelectorAll('header .btn, header button');

    // Menyuni ochish/yopish
    nav.classList.toggle('active');

    // Tugmalarni ham ko'rsatish/yashirish
    btns.forEach(btn => {
        if (nav.classList.contains('active')) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    });
}

function toggleMenu() {
    const header = document.querySelector('header');
    header.classList.toggle('active');
}