$(function () {
  // 움직임 줄이기 설정을 존중한다.
  var SPEED = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 250;

  // 모바일 메뉴 열기/닫기
  $('#menu-btn').on('click', function () {
    $('#site-nav').toggleClass('open');
    var isOpen = $('#site-nav').hasClass('open');
    $(this).attr('aria-expanded', isOpen ? 'true' : 'false');
  });

  // 메뉴 선택 후 모바일 메뉴 닫기
  $('#site-nav a').on('click', function () {
    $('#site-nav').removeClass('open');
    $('#menu-btn').attr('aria-expanded', 'false');
  });

  // FAQ 답변 펼치기/접기
  $('.faq-answer').hide();
  $('.faq-question').on('click', function () {
    var answer = $(this).next('.faq-answer');
    answer.stop(true, true).slideToggle(SPEED);
    var expanded = $(this).attr('aria-expanded') === 'true';
    $(this).attr('aria-expanded', expanded ? 'false' : 'true');
    $(this).find('span').text(expanded ? '＋' : '−');
  });

  // 확인 알림 표시 후 자동으로 숨기기
  $('#notify-btn').on('click', function () {
    $('#notice').text('방문해 주셔서 감사합니다.').stop(true, true)
      .fadeIn(SPEED).delay(1300).fadeOut(SPEED, function () {
        $(this).text('');
      });
  });
});
