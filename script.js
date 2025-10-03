document.addEventListener('DOMContentLoaded', () => {

    // URL do Formspree para a Landing Page (MUDAR AQUI!)
    const FORMSPREE_LEAD_URL = 'SUA_URL_DO_FORMSPREE_LEAD'; 

    const leadForm = document.getElementById('lead-form');
    const formFeedback = document.getElementById('form-feedback');

    // Função para fazer o envio AJAX do formulário
    if (leadForm) {
        leadForm.addEventListener('submit', async function(e) {
            e.preventDefault();

            // Feedback de processamento
            formFeedback.textContent = 'Enviando...';
            formFeedback.style.color = '#3f51b5'; 

            try {
                // Envio AJAX usando FormData
                const formData = new FormData(leadForm);
                
                const response = await fetch(FORMSPREE_LEAD_URL, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json' 
                    }
                });

                if (response.ok) {
                    // Sucesso: Exibe mensagem e limpa o formulário
                    formFeedback.textContent = 'Sucesso! O Guia foi enviado para o seu e-mail.';
                    formFeedback.style.color = '#4CAF50';
                    leadForm.reset();
                } else {
                    // Falha: Tenta obter a mensagem de erro do Formspree
                    const data = await response.json();
                    formFeedback.textContent = data.error || 'Falha ao enviar. Tente novamente.';
                    formFeedback.style.color = '#ff6347';
                }
            } catch (error) {
                // Erro de rede/conexão
                formFeedback.textContent = 'Erro de rede. Por favor, verifique sua conexão.';
                formFeedback.style.color = '#ff6347';
                console.error('Lead Form Fetch Error:', error);
            }
        });
    }
});