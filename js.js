// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', () => {

    // Seletores das TELAS
    const loginScreen = document.getElementById('login-screen');
    const recoverScreen = document.getElementById('recover-screen');
    const resetScreen = document.getElementById('reset-screen');
    const allScreens = [loginScreen, recoverScreen, resetScreen];

    // Função para mostrar uma tela e esconder as outras
    function showScreen(screenToShow) {
        // Esconde todas as telas
        allScreens.forEach(screen => {
            if (screen) {
                screen.classList.remove('active');
            }
        });
        // Mostra a tela desejada
        if (screenToShow) {
            screenToShow.classList.add('active');
        }
    }

    // --- Lógica da Tela de Login ---
    const forgotLink = document.getElementById('forgot-link');
    const loginForm = document.getElementById('login-form');

    if (forgotLink) {
        forgotLink.addEventListener('click', (e) => {
            e.preventDefault(); // Impede que o link recarregue a página
            console.log('Mostrando tela de recuperação');
            showScreen(recoverScreen);
        });
    }

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Aqui iria a lógica de login real
            alert('Login (simulado) com sucesso!');
            // Ex: window.location.href = 'dashboard.html';
        });
    }

    // --- Lógica da Tela de Recuperação ---
    const sendLinkBtn = document.getElementById('send-link-btn');
    const backLoginLink = document.getElementById('back-login-link');

    if (sendLinkBtn) {
        sendLinkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Simula o envio do link e navega para a redefinição
            console.log('Mostrando tela de redefinição');
            showScreen(resetScreen);
        });
    }

    if (backLoginLink) {
        backLoginLink.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Mostrando tela de login');
            showScreen(loginScreen);
        });
    }

    // --- Lógica da Tela de Redefinição ---
    const savePassBtn = document.getElementById('save-pass-btn');

    if (savePassBtn) {
        savePassBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // Simula o salvamento da senha
            alert('Senha redefinida com sucesso! Redirecionando para o login.');
            console.log('Mostrando tela de login');
            showScreen(loginScreen);
        });
    }
});