document.addEventListener('DOMContentLoaded', () => {

    const navLinks = document.querySelectorAll('.nav-link');
    const contentPages = document.querySelectorAll('.content-page');
    const pageTitle = document.getElementById('page-title');

    // Navegação principal
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Pega o alvo (ex: "dashboard") e o texto do link (ex: "Dashboard")
            const targetId = link.getAttribute('data-target');
            const targetPage = document.getElementById(targetId + '-page');
            const targetTitle = link.textContent;

            // Remove 'active' de todos os links e páginas
            navLinks.forEach(nav => nav.classList.remove('active'));
            contentPages.forEach(page => page.classList.remove('active'));

            // Adiciona 'active' ao link clicado e à página correspondente
            link.classList.add('active');
            if (targetPage) {
                targetPage.classList.add('active');
            }

            // Atualiza o título no cabeçalho
            if (pageTitle) {
                pageTitle.textContent = targetTitle;
            }
        });
    });

    // Link de Sair (simples, apenas um alerta)
    const sairLink = document.querySelector('.nav-link-sair');
    if (sairLink) {
        sairLink.addEventListener('click', (e) => {
            e.preventDefault();
            // Em um app real, aqui você redirecionaria para a página de login
            alert('Saindo do sistema...');
            // Ex: window.location.href = 'login.html'; 
        });
    }

    /* -------------------------------------------------
    --- NOVA LÓGICA: Janelas (Modais) ---
    -------------------------------------------------
    */

    // Seleciona os elementos do modal
    const deleteModalOverlay = document.getElementById('delete-modal-overlay');
    const editModalOverlay = document.getElementById('edit-modal-overlay');
    const allModals = [deleteModalOverlay, editModalOverlay];

    // Seleciona TODOS os botões de fechar (X e Cancelar)
    const closeButtons = document.querySelectorAll('.btn-close-modal');

    // Função para ABRIR um modal
    function openModal(modal) {
        if (modal) {
            modal.classList.add('active');
        }
    }

    // Função para FECHAR um modal
    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Adiciona evento de clique para fechar em TODOS os botões "fechar"
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Encontra o modal pai do botão e o fecha
            const modal = button.closest('.modal-overlay');
            closeModal(modal);
        });
    });

    // Adiciona evento de clique para fechar no FUNDO (overlay)
    allModals.forEach(modal => {
        if (modal) {
            modal.addEventListener('click', (e) => {
                // Fecha o modal APENAS se o clique for no fundo (o próprio overlay)
                if (e.target === modal) {
                    closeModal(modal);
                }
            });
        }
    });

    // Adiciona evento para ABRIR os modais
    // Usamos 'document.body' para garantir que os botões sejam encontrados
    // mesmo em páginas que são mostradas/escondidas.
    document.body.addEventListener('click', (e) => {
        // Se o botão clicado (ou seu ícone) tiver a classe 'btn-delete'
        if (e.target.closest('.btn-delete')) {
            e.preventDefault();
            // Abre o modal de exclusão
            openModal(deleteModalOverlay);
        }

        // Se o botão clicado (ou seu ícone) tiver a classe 'btn-edit'
        if (e.target.closest('.btn-edit')) {
            e.preventDefault();
            // Abre o modal de edição
            openModal(editModalOverlay);
        }
    });

    // Lógica dos botões de ação DENTRO do modal
    const confirmDeleteBtn = document.getElementById('confirm-delete-btn');
    if (confirmDeleteBtn) {
        confirmDeleteBtn.addEventListener('click', () => {
            // Aqui iria a lógica real de exclusão
            alert('Item (simulado) excluído com sucesso!');
            closeModal(deleteModalOverlay);
        });
    }

    const saveChangesBtn = document.getElementById('save-changes-btn');
    if (saveChangesBtn) {
        saveChangesBtn.addEventListener('click', () => {
            // Aqui iria a lógica real de salvar a edição
            alert('Alterações (simuladas) salvas com sucesso!');
            closeModal(editModalOverlay);
        });
    }

});