/**
 * ==========================================
 * VALIDAÇÕES DO FORMULÁRIO - PYR TECH
 * ==========================================
 * Arquivo responsável por todas as validações
 * do formulário de contato
 */

$(document).ready(function() {
    
    // ==================== MÁSCARAS ====================
    // Aceita telefones fixos (10 dígitos) e celulares (11 dígitos)
    $('#telefone').mask('00-0000-0000#', {
        placeholder: "00-0000-0000#"
    });
    
    // ==================== CONTADOR DE CARACTERES ====================
    $('#mensagem').on('input', function() {
        const length = $(this).val().length;
        $('#charCount').text(length);
        
        if (length > 200) {
            $('#charCount').parent().addClass('warning');
        } else {
            $('#charCount').parent().removeClass('warning');
        }
    });
    
    // ==================== VALIDAÇÃO DO NOME ====================
    function validarNome() {
        const nome = $('#nome').val().trim();
        const nomeSemEspacos = nome.replace(/\s+/g, '');
        
        if (nome === '') {
            $('#nome').removeClass('is-valid').addClass('is-invalid');
            $('#nome').siblings('.invalid-feedback').text('O nome é obrigatório.');
            return false;
        } else if (nomeSemEspacos.length < 2) {
            $('#nome').removeClass('is-valid').addClass('is-invalid');
            $('#nome').siblings('.invalid-feedback').text('O nome deve conter pelo menos 2 caracteres (sem contar espaços).');
            return false;
        } else {
            $('#nome').removeClass('is-invalid').addClass('is-valid');
            return true;
        }
    }
    
    // ==================== VALIDAÇÃO DO EMAIL ====================
    function validarEmail() {
        const email = $('#email').val().trim();
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        
        if (email === '') {
            $('#email').removeClass('is-valid').addClass('is-invalid');
            $('#email').siblings('.invalid-feedback').text('O e-mail é obrigatório.');
            return false;
        } else if (!emailRegex.test(email)) {
            $('#email').removeClass('is-valid').addClass('is-invalid');
            $('#email').siblings('.invalid-feedback').text('Digite um e-mail válido (exemplo@dominio.com).');
            return false;
        } else {
            $('#email').removeClass('is-invalid').addClass('is-valid');
            return true;
        }
    }
    
    // ==================== VALIDAÇÃO DO TELEFONE ====================
    function validarTelefone() {
        const telefone = $('#telefone').val().replace(/\D/g, '');
        
        if (telefone === '') {
            $('#telefone').removeClass('is-valid').addClass('is-invalid');
            $('#telefone').siblings('.invalid-feedback').text('O telefone é obrigatório.');
            return false;
        } else if (telefone.length < 10 || telefone.length > 11) {
            $('#telefone').removeClass('is-valid').addClass('is-invalid');
            $('#telefone').siblings('.invalid-feedback').text('O telefone deve estar no formato 00-0000-0000 ou 00-00000-0000.');
            return false;
        } else {
            $('#telefone').removeClass('is-invalid').addClass('is-valid');
            return true;
        }
    }
    
    // ==================== VALIDAÇÃO DA MENSAGEM ====================
    function validarMensagem() {
        const mensagem = $('#mensagem').val().trim();
        const length = mensagem.length;
        
        if (mensagem === '') {
            $('#mensagem').removeClass('is-valid').addClass('is-invalid');
            $('#mensagem').siblings('.invalid-feedback').text('A mensagem é obrigatória.');
            return false;
        } else if (length < 15) {
            $('#mensagem').removeClass('is-valid').addClass('is-invalid');
            $('#mensagem').siblings('.invalid-feedback').text('A mensagem deve conter no mínimo 15 caracteres.');
            return false;
        } else if (length > 200) {
            $('#mensagem').removeClass('is-valid').addClass('is-invalid');
            $('#mensagem').siblings('.invalid-feedback').text('A mensagem deve conter no máximo 200 caracteres.');
            return false;
        } else {
            $('#mensagem').removeClass('is-invalid').addClass('is-valid');
            return true;
        }
    }
    
    // ==================== VALIDAÇÃO EM TEMPO REAL ====================
    $('#nome').on('blur input', validarNome);
    $('#email').on('blur input', validarEmail);
    $('#telefone').on('blur input', validarTelefone);
    $('#mensagem').on('blur input', validarMensagem);
    
    // ==================== SUBMIT DO FORMULÁRIO ====================
    $('#formContato').on('submit', function(e) {
        e.preventDefault();
        
        // Validar todos os campos
        const nomeValido = validarNome();
        const emailValido = validarEmail();
        const telefoneValido = validarTelefone();
        const mensagemValida = validarMensagem();
        
        // Verificar se todos são válidos
        if (nomeValido && emailValido && telefoneValido && mensagemValida) {
            // Mostrar modal de sucesso
            $('#modalSucesso').modal('show');
            
            // Limpar formulário após fechar o modal
            $('#modalSucesso').on('hidden.bs.modal', function() {
                $('#formContato')[0].reset();
                $('#formContato .form-control').removeClass('is-valid is-invalid');
                $('#charCount').text('0');
            });
        } else {
            // Scroll para o primeiro campo inválido
            $('html, body').animate({
                scrollTop: $('.is-invalid:first').offset().top - 100
            }, 500);
        }
    });
    
});