(function () {
  'use strict';

  function byId(id) { return document.getElementById(id); }
  function show(el) { if (el) el.classList.remove('hidden'); }
  function hide(el) { if (el) el.classList.add('hidden'); }
  function normalize(s) {
    return (s || '').toLowerCase().trim().replace(/\s+/g, ' ');
  }

  document.querySelectorAll('.nav-tabs button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var sectionId = 'section-' + btn.getAttribute('data-section');
      document.querySelectorAll('.panel').forEach(function (p) {
        p.classList.toggle('active', p.id === sectionId);
      });
    });
  });

  // ========== 1. LOVE COMPATIBILITY TEST ==========
  var REASONS = [
    'Karena dia sabar banget ngadepin kamu.',
    'Karena kalian sama-sama suka makan.',
    'Karena pasangan kamu selalu ingat tanggal penting.',
    'Karena kalian jarang beneran berantem.',
    'Karena dia mau dengerin cerita kamu yang panjang.',
    'Karena kalian saling percaya.',
    'Karena dia nerima kamu apa adanya.',
    'Karena kalian suka bercanda bareng.',
    'Karena dia selalu ada pas kamu butuh.',
    'Karena chemistry kalian di atas rata-rata.',
  ];

  function runConfetti() {
    var container = byId('confetti-container');
    if (!container) return;
    var colors = ['#ff6b9d', '#ffb8d0', '#ffd93d', '#fff', '#e84a7a'];
    for (var i = 0; i < 80; i++) {
      var c = document.createElement('div');
      c.className = 'confetti';
      c.style.left = Math.random() * 100 + 'vw';
      c.style.background = colors[Math.floor(Math.random() * colors.length)];
      c.style.animationDelay = Math.random() * 0.5 + 's';
      c.style.animationDuration = 2 + Math.random() * 2 + 's';
      container.appendChild(c);
      setTimeout(function (el) {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 4000, c);
    }
  }

  function drawShareImage(name1, name2, score, reason) {
    var canvas = byId('share-canvas');
    if (!canvas) return null;
    var w = 400;
    var h = 320;
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#4a2842';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#c45d8a';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#fff0f5';
    ctx.font = 'bold 24px Quicksand, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Love Compatibility', w / 2, 50);
    ctx.font = '18px Quicksand, sans-serif';
    ctx.fillStyle = '#e8b4c8';
    ctx.fillText(name1 + ' & ' + name2, w / 2, 85);
    ctx.fillStyle = '#ffb8d0';
    ctx.font = 'bold 48px Quicksand, sans-serif';
    ctx.fillText('Love Score: ' + score + '%', w / 2, 155);
    ctx.fillStyle = '#e8b4c8';
    ctx.font = '14px Quicksand, sans-serif';
    var lines = reason.match(/.{1,36}(\s|$)/g) || [reason];
    var y = 200;
    lines.forEach(function (line) {
      ctx.fillText(line.trim(), w / 2, y);
      y += 22;
    });
    return canvas;
  }

  byId('compat-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name1 = (byId('compat-name1').value || 'Kamu').trim();
    var name2 = (byId('compat-name2').value || 'Pasangan').trim();
    var dateStr = byId('compat-date').value;
    var score = 75 + Math.floor(Math.random() * 24);
    if (dateStr) {
      var d = new Date(dateStr);
      var months = (new Date().getFullYear() - d.getFullYear()) * 12 + (new Date().getMonth() - d.getMonth());
      if (months > 12) score = Math.min(99, score + 5);
      if (months > 24) score = Math.min(99, score + 3);
    }
    hide(byId('compat-form'));
    show(byId('compat-result'));
    byId('score-number').textContent = score;
    byId('compat-reason').textContent = REASONS[score % REASONS.length];
    var lowScoreGifs = byId('compat-low-score-gifs');
    if (score > 80 && lowScoreGifs) {
      show(lowScoreGifs);
    } else if (lowScoreGifs) {
      hide(lowScoreGifs);
    }
    var bar = byId('compat-progress');
    bar.style.width = '0%';
    requestAnimationFrame(function () {
      bar.style.width = score + '%';
    });
    runConfetti();
  });

  byId('share-result').addEventListener('click', function () {
    var name1 = (byId('compat-name1').value || 'Kamu').trim();
    var name2 = (byId('compat-name2').value || 'Pasangan').trim();
    var score = byId('score-number').textContent;
    var reason = byId('compat-reason').textContent;
    var canvas = drawShareImage(name1, name2, score, reason);
    if (canvas) {
      var link = document.createElement('a');
      link.download = 'love-score-' + name1 + '-' + name2 + '.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    }
  });

  // ========== 2. ROMANTIC RELATIONSHIP QUALITY ==========
  var QUIZ_QUESTIONS = [
    { q: 'Ideal kencan pertama menurut kamu?', opts: [
      { text: 'Makan enak berdua', score: 4 }, { text: 'Nonton film', score: 2 },
      { text: 'Jalan-jalan ke tempat baru', score: 5 }, { text: 'Ngobrol santai di kafe', score: 4 }
    ]},
    { q: 'Yang paling penting dalam hubungan?', opts: [
      { text: 'Kejujuran', score: 5 }, { text: 'Quality time', score: 5 },
      { text: 'Dukungan satu sama lain', score: 5 }, { text: 'Kebebasan & saling percaya', score: 5 }
    ]},
    { q: 'Cara kamu paling suka mengungkapkan sayang?', opts: [
      { text: 'Kata-kata & pujian', score: 4 }, { text: 'Pelukan & sentuhan', score: 4 },
      { text: 'Bantu mengerjakan sesuatu', score: 4 }, { text: 'Hadiah atau kejutan', score: 3 }
    ]},
    { q: 'Saat ada konflik, kamu biasanya…', opts: [
      { text: 'Langsung bicara baik-baik', score: 5 }, { text: 'Butuh waktu sendirian dulu', score: 3 },
      { text: 'Cari solusi bareng', score: 5 }, { text: 'Bawa makanan biar adem', score: 4 }
    ]},
    { q: 'Cinta itu menurut kamu…', opts: [
      { text: 'Perasaan yang dalam & setia', score: 5 }, { text: 'Petualangan bareng', score: 4 },
      { text: 'Tempat paling nyaman', score: 5 }, { text: 'Pilihan tiap hari untuk tetap memilih dia', score: 5 }
    ]},
  ];

  var QUIZ_TIPS_PSIKOLOGI = [
    'Komunikasi aktif: sampaikan perasaan dengan "Aku merasa..." bukan menyalahkan. Ini mengurangi defensif dan konflik (Gottman).',
    'Apresiasi setiap hari: ucapkan terima kasih untuk hal kecil. Pasangan yang rutin mengapresiasi lebih bahagia dan tahan lama.',
    'Quality time tanpa gadget: luangkan waktu fokus berdua tanpa notifikasi. Kehadiran penuh memperkuat ikatan.',
    'Repair after conflict: setelah bertengkar, usahakan perbaikan (humor, pelukan, minta maaf). Hubungan sehat bukan yang tidak pernah konflik, tapi yang bisa memperbaiki.',
    'Kenali bahasa cinta masing-masing: ada yang lewat kata, sentuhan, waktu, bantuan, atau hadiah. Penuhi yang pasangan butuh.',
    'Buat ritual bersama: sarapan Minggu, jalan sore, atau malam tanpa layar. Ritual memberi rasa aman dan predictability.',
    'Jaga diri sendiri: hubungan sehat butuh dua individu yang oke. Istirahat, hobi, dan batas yang jelas itu penting.',
  ];

  var quizState = { index: 0, totalScore: 0 };
  var QUIZ_MAX_SCORE = 5 * 5;

  function getQuizScoreLabel(percent) {
    if (percent >= 85) return 'Sangat baik — fondasi hubungan kamu kuat.';
    if (percent >= 70) return 'Baik — tetap rawat komunikasi dan waktu bersama.';
    if (percent >= 55) return 'Cukup — ada ruang untuk lebih terbuka dan hadir.';
    return 'Perlu diperhatikan — fokus pada kejujuran dan quality time.';
  }

  function renderQuiz() {
    var q = QUIZ_QUESTIONS[quizState.index];
    byId('quiz-question').textContent = q.q;
    byId('quiz-progress').textContent = 'Pertanyaan ' + (quizState.index + 1) + ' dari ' + QUIZ_QUESTIONS.length;
    var opts = byId('quiz-options');
    opts.innerHTML = '';
    q.opts.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = opt.text;
      btn.addEventListener('click', function () {
        quizState.totalScore += opt.score;
        quizState.index += 1;
        if (quizState.index >= QUIZ_QUESTIONS.length) {
          hide(byId('quiz-game'));
          show(byId('quiz-result'));
          var percent = Math.round((quizState.totalScore / QUIZ_MAX_SCORE) * 100);
          byId('quiz-score-number').textContent = percent;
          byId('quiz-score-label').textContent = getQuizScoreLabel(percent);
          var list = byId('quiz-tips-list');
          list.innerHTML = '';
          QUIZ_TIPS_PSIKOLOGI.forEach(function (tip) {
            var li = document.createElement('li');
            li.textContent = tip;
            list.appendChild(li);
          });
        } else {
          renderQuiz();
        }
      });
      opts.appendChild(btn);
    });
  }

  byId('quiz-start-btn').addEventListener('click', function () {
    quizState = { index: 0, totalScore: 0 };
    hide(byId('quiz-start'));
    show(byId('quiz-game'));
    hide(byId('quiz-result'));
    renderQuiz();
  });

  byId('quiz-restart').addEventListener('click', function () {
    hide(byId('quiz-result'));
    hide(byId('quiz-game'));
    show(byId('quiz-start'));
  });

  // ========== 3. WILL YOU BE MY VALENTINE? ==========
  (function () {
    var btnNo = byId('btn-no');
    var wrap = byId('valentine-buttons-wrap');
    var zone = byId('valentine-no-zone');
    if (!wrap || !btnNo || !zone) return;
    btnNo.style.pointerEvents = 'none';
    btnNo.setAttribute('aria-hidden', 'true');
    function zoneRect() { return zone.getBoundingClientRect(); }
    function moveNoAway(clientX, clientY) {
      var r = zoneRect();
      var centerX = r.left + r.width / 2;
      var centerY = r.top + r.height / 2;
      var dx = clientX - centerX;
      var dy = clientY - centerY;
      var dist = Math.sqrt(dx * dx + dy * dy) || 1;
      var run = 60;
      var oppositeX = (centerX - (dx / dist) * run) - r.left - r.width / 2;
      var oppositeY = (centerY - (dy / dist) * run) - r.top - r.height / 2;
      var maxX = r.width / 2 - btnNo.offsetWidth / 2;
      var maxY = r.height / 2 - btnNo.offsetHeight / 2;
      oppositeX = Math.max(-maxX, Math.min(maxX, oppositeX));
      oppositeY = Math.max(-maxY, Math.min(maxY, oppositeY));
      btnNo.style.transform = 'translate(-50%, -50%) translate(' + oppositeX + 'px, ' + oppositeY + 'px)';
    }
    wrap.addEventListener('mousemove', function (e) {
      moveNoAway(e.clientX, e.clientY);
    });
    wrap.addEventListener('touchmove', function (e) {
      if (e.touches.length) moveNoAway(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    wrap.addEventListener('mouseleave', function () {
      btnNo.style.transform = 'translate(-50%, -50%) translate(0, 0)';
    });
  })();
  byId('btn-yes').addEventListener('click', function () {
    hide(byId('valentine-buttons-wrap'));
    show(byId('valentine-success'));
  });
  byId('popup-close').addEventListener('click', function () {
    hide(byId('popup-yakin'));
  });

  // ========== 4. PUZZLE FOTO ==========
  var puzzleOrder = [];
  var puzzleSolved = [0, 1, 2, 3, 4, 5, 6, 7, 8];
  var puzzleSelected = null;
  var puzzleImageUrl = null;
  byId('puzzle-file').addEventListener('change', function () {
    byId('puzzle-start-btn').disabled = !this.files || !this.files.length;
  });
  byId('puzzle-start-btn').addEventListener('click', function () {
    var file = byId('puzzle-file').files[0];
    if (!file) return;
    var url = URL.createObjectURL(file);
    puzzleImageUrl = url;
    puzzleOrder = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    shuffleArray(puzzleOrder);
    puzzleSelected = null;
    hide(byId('puzzle-upload'));
    hide(byId('puzzle-success'));
    show(byId('puzzle-game'));
    renderPuzzle();
  });
  function shuffleArray(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i];
      arr[i] = arr[j];
      arr[j] = t;
    }
  }
  function renderPuzzle() {
    var board = byId('puzzle-board');
    board.innerHTML = '';
    var size = 3;
    for (var i = 0; i < 9; i++) {
      var cell = document.createElement('div');
      cell.className = 'puzzle-cell';
      cell.dataset.index = i;
      var pieceIndex = puzzleOrder[i];
      var row = Math.floor(pieceIndex / size);
      var col = pieceIndex % size;
      var img = document.createElement('img');
      img.src = puzzleImageUrl;
      img.style.marginLeft = -(col * 100) + '%';
      img.style.marginTop = -(row * 100) + '%';
      img.style.width = (size * 100) + '%';
      img.style.height = (size * 100) + '%';
      cell.appendChild(img);
      cell.addEventListener('click', function () {
        var idx = parseInt(this.dataset.index, 10);
        if (puzzleSelected === null) {
          puzzleSelected = idx;
          board.querySelectorAll('.puzzle-cell').forEach(function (c) {
            c.classList.toggle('selected', parseInt(c.dataset.index, 10) === idx);
          });
        } else if (puzzleSelected !== idx) {
          var temp = puzzleOrder[puzzleSelected];
          puzzleOrder[puzzleSelected] = puzzleOrder[idx];
          puzzleOrder[idx] = temp;
          puzzleSelected = null;
          renderPuzzle();
          if (puzzleOrder.every(function (v, i) { return v === i; })) {
            setTimeout(function () {
              hide(byId('puzzle-game'));
              show(byId('puzzle-success'));
            }, 300);
          }
        }
      });
      board.appendChild(cell);
    }
  }

  // ========== 5. ESCAPE ROOM ==========
  var ESCAPE_CONFIG = {
    questions: [
      { q: 'Angka berapa yang jadi tanggal Hari Valentine? (jawab angka saja)', answer: '14' },
      { q: 'Bunga berduri yang biasa dipakai untuk bilang "aku cinta kamu". Apa namanya?', answer: ['mawar', 'rose'] },
      { q: 'Dewa kecil bersayap yang suka memanah hati orang. Siapa? (nama dalam bahasa Inggris)', answer: 'cupid' },
      { q: 'Kota di Italia tempat cerita Romeo & Juliet. Apa namanya?', answer: ['verona', 'verona italia'] },
      { q: 'Hewan bersayap yang sering digambarkan bersama Cupid sebagai lambang cinta. Satu kata.', answer: ['merpati', 'dove', 'burung'] },
    ],
    videoUrl: '',
    youtubeWatchUrl: 'https://www.youtube.com/watch?v=413xi0fC8hg&t=72',
  };

  var escapeState = { index: 0 };
  function renderEscape() {
    var q = ESCAPE_CONFIG.questions[escapeState.index];
    byId('escape-question').textContent = q.q;
    byId('escape-answer').value = '';
    byId('escape-progress').textContent = 'Pertanyaan ' + (escapeState.index + 1) + ' dari ' + ESCAPE_CONFIG.questions.length;
  }
  byId('escape-start-btn').addEventListener('click', function () {
    escapeState = { index: 0 };
    hide(byId('escape-start'));
    show(byId('escape-game'));
    hide(byId('escape-success'));
    renderEscape();
  });
  function isEscapeAnswerCorrect(expected, userAnswer) {
    if (!userAnswer) return false;
    if (Array.isArray(expected)) {
      return expected.some(function (ans) { return normalize(String(ans)) === userAnswer; });
    }
    return normalize(String(expected)) === userAnswer;
  }
  byId('escape-submit').addEventListener('click', function () {
    var userAnswer = normalize(byId('escape-answer').value);
    var expected = ESCAPE_CONFIG.questions[escapeState.index].answer;
    if (isEscapeAnswerCorrect(expected, userAnswer)) {
      escapeState.index += 1;
      if (escapeState.index >= ESCAPE_CONFIG.questions.length) {
        hide(byId('escape-game'));
        show(byId('escape-success'));
        var wrap = byId('escape-video-wrap');
        var ph = document.querySelector('.video-placeholder');
        var iframe = byId('escape-video');
        var btnYt = byId('escape-youtube-btn');
        if (ESCAPE_CONFIG.youtubeWatchUrl) {
          if (ph) ph.style.display = 'none';
          if (iframe) iframe.style.display = 'none';
          var hint = wrap && wrap.querySelector('.video-unmute-hint');
          if (hint) hint.style.display = 'none';
          if (btnYt) {
            btnYt.href = ESCAPE_CONFIG.youtubeWatchUrl;
            show(btnYt);
          }
        } else if (ESCAPE_CONFIG.videoUrl) {
          if (ph) ph.style.display = 'none';
          if (btnYt) hide(btnYt);
          if (iframe) {
            iframe.src = ESCAPE_CONFIG.videoUrl;
            iframe.style.display = 'block';
          }
        }
      } else {
        renderEscape();
      }
    } else {
      alert('Jawaban salah. Coba lagi!');
    }
  });
  byId('escape-answer').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') byId('escape-submit').click();
  });
})();
