let tema = document.querySelector('.claro')

tema.addEventListener('click', function () {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        tema.textContent = 'Modo Escuro';
    } else {
        tema.textContent = 'Modo Claro'
    }
    
});