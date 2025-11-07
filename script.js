$(document).ready(function() {
  // Visibility toggle example
  $('#hideBtn').click(() => $('#togglePara').hide(600));
  $('#showBtn').click(() => $('#togglePara').show(600));
  $('#toggleBtn').click(() => $('#togglePara').toggle(600));

  // Fade effects with aria update
  $('#fadeInBtn').click(() => $('#fadeImg').fadeIn(600).attr('aria-hidden', 'false'));
  $('#fadeOutBtn').click(() => $('#fadeImg').fadeOut(600).attr('aria-hidden', 'true'));
  $('#fadeToggleBtn').click(() => $('#fadeImg').fadeToggle(600));

  // Slide effects with aria
  $('#slideDownBtn').click(() => $('#panel').slideDown(600).attr('aria-hidden', 'false'));
  $('#slideUpBtn').click(() => $('#panel').slideUp(600).attr('aria-hidden', 'true'));
  $('#slideToggleBtn').click(() => {
    $('#panel').slideToggle(600);
    $('#panel').attr('aria-hidden', !$('#panel').is(':visible'));
  });

  // Form input and email validation
  $('#nameInput, #emailInput').on('input', () => {
    let name = $('#nameInput').val().trim();
    let email = $('#emailInput').val().trim();
    let validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (email.length > 0 && !validEmail) {
      $('#emailError').show();
    } else {
      $('#emailError').hide();
    }
    $('#liveOutput').text(name + (name && email ? ' | ' : '') + email);
  });

  // Basic animation example
  $('#animateBtn').click(() => {
    $('#animationSquare').stop(true,true).animate({ width: '200px', height: '200px', left: '+=100px' }, 1000);
  });

  // Sequential animation
  $('#seqAnimBtn').click(() => {
    $('#animationSquare').stop(true,true)
      .animate({ left: '+=100' }, 500)
      .animate({ top: '+=100' }, 500)
      .animate({ width: '50px', height: '50px' }, 500)
      .animate({ left: 0, top: 0, width: '100px', height: '100px' }, 500);
  });

  // Combined animation
  $('#combAnimBtn').click(() => {
    $('#animationSquare').stop(true,true).animate({ opacity: 0.5, width: '150px', left: '+=75px' }, 700);
  });

  // Gallery with accessibility and effects
  $('.gallery .gallery-item').attr('tabindex', '0')
    .on('mouseenter focus', function() { $(this).fadeTo(200, 0.5); })
    .on('mouseleave blur', function() { $(this).fadeTo(200, 1); })
    .on('click keydown', function(e) {
      if (e.type === 'click' || e.key === 'Enter' || e.key === ' ') {
        $('.gallery .gallery-item').removeClass('active').attr('aria-selected', 'false');
        $(this).addClass('active').attr('aria-selected', 'true');
      }
    });

  // Scroll top button visibility and click handler
  $(window).scroll(() => {
    $('#scrollTopBtn').fadeToggle($(window).scrollTop() > 300);
  });

  $('#scrollTopBtn').click(() => {
    $('html, body').animate({ scrollTop: 0 }, 600);
  });
});
