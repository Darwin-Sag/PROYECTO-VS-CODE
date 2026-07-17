$(document).ready(function () {
  
  const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
  tooltipTriggerList.map(function (tooltipTriggerEl) {
    return new bootstrap.Tooltip(tooltipTriggerEl);
  });

  const toastEl = document.getElementById('systemToast');
  const systemToast = bootstrap.Toast.getOrCreateInstance(toastEl);
  const $toastMsg = $('#toastMessage');

  $('#btnToggleCodeView').on('click', function () {
    const $box = $('#simulatedCodeBox');
    $box.fadeToggle(300, function() {
      if($box.is(':visible')) {
        $box.css('opacity', '0.5').animate({opacity: 1}, 200);
      }
    });
  });

  $('#btnStartLiveShare').on('click', function () {
    const $btn = $(this);
    const $container = $('#liveShareContainer');
    const $link = $('#liveShareLink');
    
    $btn.prop('disabled', true).html('<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span> Generando entorno...');
    
    setTimeout(function () {
      const randomSessionId = Math.random().toString(36).substring(2, 12);
      $link.text('https://vscode.dev/live/' + randomSessionId);
      
      $btn.hide();
      $container.removeClass('d-none').hide().fadeIn(400);
      
      $toastMsg.html('<i class="bi bi-broadcast fs-5 me-2 align-middle"></i> Sesión Live Share iniciada.');
      systemToast.show();
    }, 1800);
  });

  $('#btnCopyLink').on('click', function() {
    $toastMsg.html('<i class="bi bi-clipboard-check fs-5 me-2 align-middle"></i> Enlace copiado al portapapeles.');
    systemToast.show();
  });

  $('.trigger-toast-btn').on('click', function() {
    const $btn = $(this);
    $btn.prop('disabled', true).text('Instalando...');
    
    setTimeout(() => {
      $toastMsg.html('<i class="bi bi-check2-circle fs-5 me-2 align-middle"></i> Extensión instalada.');
      systemToast.show();
      $btn.prop('disabled', false).text('Instalado').removeClass('btn-primary').addClass('btn-outline-success');
    }, 800);
  });

  $('#contactForm').on('submit', function (event) {
    event.preventDefault(); 
    if (this.checkValidity()) {
      $toastMsg.html('<i class="bi bi-send-check fs-5 me-2 align-middle"></i> Ticket de soporte enviado correctamente.');
      systemToast.show(); 
      this.reset();
      $(this).removeClass('was-validated');
    } else {
      $(this).addClass('was-validated');
    }
  });

});