// Local stand-in for the hosted Userflow runtime. It is NOT Userflow: it only takes over the
// stub the public loader created, flushes the loader's queue like the real runtime would,
// and draws a neutral placeholder card once a user has been identified.
;(() => {
  const w = window
  const uf = w.userflow
  const emit = (text, kind) => w.demoLog && w.demoLog(text, kind)
  let identified = false

  function showGuide() {
    if (document.querySelector('.guide')) return
    const target = document.getElementById('invite')
    const card = document.createElement('div')
    card.className = 'guide'
    card.setAttribute('role', 'dialog')
    card.innerHTML =
      '<span class="guide-tag">Stand-in guide</span>' +
      '<strong>Invite your first teammate</strong>' +
      '<p>Tap <b>Invite</b> to send your teammate a link.</p>' +
      '<div class="guide-foot"><span>1 of 3</span><button type="button">Got it</button></div>'
    card.querySelector('button').onclick = () => card.remove()
    card.style.top = target.offsetTop + target.offsetHeight + 14 + 'px'
    target.closest('.screen').appendChild(card)
    target.classList.add('highlight')
    emit('Guide shown', 'good')
    w.demoDone && w.demoDone('shown')
  }

  Object.assign(uf, {
    _stubbed: false,
    init() {},
    async identify() {
      if (!identified) {
        identified = true
        emit('identify() completed', 'ok')
        setTimeout(showGuide, 120)
      }
    },
    async track() {},
    reset() {}
  })

  // The real runtime drains USERFLOWJS_QUEUE on load. Do the same for calls made before loading.
  const queue = w.USERFLOWJS_QUEUE || []
  while (queue.length) {
    const [method, deferred, args] = queue.shift()
    Promise.resolve(uf[method] && uf[method](...args)).then(
      (value) => deferred && deferred.resolve(value),
      (error) => deferred && deferred.reject(error)
    )
  }
  emit('SDK runtime started', 'ok')
})()
