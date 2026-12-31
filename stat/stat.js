// 모아 자료실 익명 집계. 자료실 화면(첫 화면·사용법)에서만 쓰고, 프로그램과 close/ 화면에는 넣지 않는다.
// CODE: goatcounter.com 가입 때 정한 Account name. 비어 있으면 아무것도 보내지 않는다.
(function () {
  'use strict'
  var CODE = ''
  var HOST = 'moa-tax.github.io'
  if (!/^[a-z0-9-]+$/.test(CODE) || location.hostname !== HOST) return

  // 운영자 본인 방문 빼기: 주소 끝에 #my-visit 을 붙여 한 번 열면 켜고 끈다.
  if (location.hash === '#my-visit') {
    try {
      var off = localStorage.getItem('skipgc') === 't'
      off ? localStorage.removeItem('skipgc') : localStorage.setItem('skipgc', 't')
      alert(off ? '이 브라우저의 방문을 다시 집계해요.' : '이 브라우저의 방문은 이제 집계하지 않아요.')
    } catch (e) { alert('이 브라우저에서는 설정을 저장할 수 없어요.') }
  }

  var page = location.pathname.replace(/^\/moa/, '').replace(/index\.html$/, '') || '/'
  window.goatcounter = { endpoint: 'https://' + CODE + '.goatcounter.com/count', path: page }

  // 버전이 바뀌어도 프로그램별로 이어서 볼 수 있게 이름을 맞춘다.
  function name(a) {
    var m = a.pathname.match(/\/download\/moa-([a-z-]+?)-v?(\d[\d.]*)\.zip$/)
    if (a.hostname === HOST && m) return ['download-' + m[1], '내려받기 ' + m[1], m[1] + ' ' + m[2]]
    if (a.hostname === HOST && /\/close\/$/.test(a.pathname)) return ['open-close', '결산검토 바로 열기', '']
    if (a.hostname === 'open.kakao.com') return ['kakao', '카카오톡 문의', page]
  }
  function click(e) {
    var a = e.target.closest && e.target.closest('a[href]'), n = a && name(a)
    if (n && (e.type === 'click' || e.button === 1) && window.goatcounter.count)
      window.goatcounter.count({ event: true, path: n[0], title: n[1], referrer: n[2] })
  }
  document.addEventListener('click', click)
  document.addEventListener('auxclick', click)

  var box = document.querySelector('footer .in > div') || document.querySelector('footer .in')
  if (box) {
    var p = document.createElement('p')
    p.style.cssText = 'font-size:14px;margin-top:10px'
    p.textContent = '방문 수와 내려받기 수를 익명으로 집계해요(GoatCounter 이용). 쿠키를 쓰지 않고 IP 주소를 저장하지 않아요. 내려받은 프로그램 안에서는 집계하지 않아요.'
    box.appendChild(p)
  }

  var s = document.createElement('script')
  s.src = document.currentScript.src.replace('stat.js', 'count.js')
  document.head.appendChild(s)
})()
