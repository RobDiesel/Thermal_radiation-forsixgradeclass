/* ==========================================================================
   Thermal Radiation Lab — Interactive Application Logic
   Pure Vanilla JS · LocalStorage Persistence · Custom SVG Charting
   ========================================================================== */

(() => {
  'use strict';

  const STORAGE_KEY = 'thermal-radiation-lab-v1';

  /* ------------------------------------------------------------------------
     Experiment Reference Data (Anchored to Uploaded Lab Photos)
     ------------------------------------------------------------------------ */
  const PHOTO_DATA = {
    silverTemp: 19.5,
    blackTemp: 25.5,
    clockLabel: "02' 01\" 66",
    timeMin: 2
  };

  const DEFAULT_ROWS = [
    { t: 0,  silver: 18.0, dark: 18.0, source: 'model' },
    { t: 1,  silver: 18.8, dark: 22.2, source: 'model' },
    { t: 2,  silver: 19.5, dark: 25.5, source: 'photo' },
    { t: 3,  silver: 20.2, dark: 28.1, source: 'model' },
    { t: 4,  silver: 20.8, dark: 30.2, source: 'model' },
    { t: 5,  silver: 21.3, dark: 31.9, source: 'model' },
    { t: 6,  silver: 21.8, dark: 33.2, source: 'model' },
    { t: 8,  silver: 22.5, dark: 35.1, source: 'model' },
    { t: 10, silver: 23.1, dark: 36.4, source: 'model' }
  ];

  const HOTSPOTS = [
    {
      id: 1,
      short: 'Silver Flask',
      badge: 'Part 1 of 7 · Surface Type A',
      title: 'Shiny Silver Conical Flask',
      desc: 'This glass conical (Erlenmeyer) flask has a smooth, shiny silver coating. It sits on the left side facing the glowing filament bulb.',
      science: 'Shiny, light-colored surfaces are good REFLECTORS and poor ABSORBERS of thermal (infrared) radiation, so the air inside warms up slowly.'
    },
    {
      id: 2,
      short: 'Heat Bulb',
      badge: 'Part 2 of 7 · Controlled Source',
      title: 'Clear Filament Heat Bulb',
      desc: 'Placed dead-center between the two flasks, this incandescent bulb sends out light and invisible infrared heat waves equally in both directions.',
      science: 'Keeping the bulb centered guarantees both flasks receive the exact same amount of radiant energy — making it a fair test!'
    },
    {
      id: 3,
      short: 'Dark Flask',
      badge: 'Part 3 of 7 · Surface Type B',
      title: 'Matte Black (Dark) Conical Flask',
      desc: 'This identical conical flask has a dark, dull (matte) black surface. It sits on the right side at the exact same distance from the bulb.',
      science: 'Dark, matte surfaces are strong ABSORBERS of infrared radiation. They soak up radiant heat and transfer it to the trapped air inside.'
    },
    {
      id: 4,
      short: 'Rubber Stopper',
      badge: 'Part 4 of 7 · Seal / Control',
      title: 'Orange Rubber Stoppers (Bungs)',
      desc: 'Each flask mouth is tightly sealed with a rubber bung that has a small center hole holding the thermometer upright.',
      science: 'The stoppers trap the heated air inside so it cannot escape by convection. They also hold both thermometers at the same depth.'
    },
    {
      id: 5,
      short: 'Lab Jacks',
      badge: 'Part 5 of 7 · Height Control',
      title: 'Adjustable Lab Jacks (Scissor Lifts)',
      desc: 'Both flasks rest on metal scissor-lift stands with knobs on the side so the teacher can raise or lower their height.',
      science: 'Using lab jacks lines up both flasks at the exact same height as the center bulb, preventing one flask from getting less heat.'
    },
    {
      id: 6,
      short: 'Thermometers',
      badge: 'Part 6 of 7 · Dependent Variable',
      title: 'Liquid-in-Glass Thermometers (°C)',
      desc: 'Blue alcohol thermometers measure the temperature of the air inside each flask in degrees Celsius (°C). Each small tick mark equals 1°C.',
      science: 'The thermometer readings are our DEPENDENT variable — the data we measure to compare how fast each flask heats up.'
    },
    {
      id: 7,
      short: 'Stop-Clock',
      badge: 'Part 7 of 7 · Time Measurement',
      title: 'School Stop-Clock (02\' 01" 66)',
      desc: 'The digital school stop-clock tracks how long the bulb heats both flasks together. In the photo it reads 2 minutes and 1.66 seconds.',
      science: 'Timing both flasks together lets us record fair temperature readings at the exact same elapsed time.'
    }
  ];

  const WORKSHEET_QUESTIONS = {
    a: [
      {
        id: 'ws1',
        num: 1,
        prompt: 'What is the INDEPENDENT variable (the one thing intentionally changed between the two flasks)?',
        options: [
          'The temperature reading on each thermometer (°C)',
          'The surface color/finish of the flask (shiny silver vs. matte black)',
          'The height of the lab jacks under the flasks',
          'The time shown on the school stop-clock'
        ],
        correct: 1,
        explanation: 'Surface color/finish is what we deliberately change so we can test whether dark or silver surfaces absorb more radiation.'
      },
      {
        id: 'ws2',
        num: 2,
        prompt: 'What is the DEPENDENT variable (the result measured to answer the scientific question)?',
        options: [
          'The color of the rubber stoppers',
          'The temperature of the air inside each flask (°C)',
          'The brightness of the classroom windows',
          'The size of the conical flasks'
        ],
        correct: 1,
        explanation: 'The air temperature inside each flask depends on how much radiant heat its surface absorbs.'
      },
      {
        id: 'ws3',
        num: 3,
        prompt: 'Which list shows ONLY controlled variables (things kept the same for a fair test)?',
        options: [
          'Distance from the bulb, flask size/shape, starting temperature, and time heated',
          'Flask color, distance from the bulb, and final thermometer reading',
          'Time heated, surface shininess, and final thermometer reading',
          'Flask color and temperature increase'
        ],
        correct: 0,
        explanation: 'To keep the test fair, everything except the flask surface color must stay identical for both setups.'
      }
    ],
    b: [
      {
        id: 'ws4',
        num: 4,
        prompt: 'Why is the filament light bulb placed dead-center between the silver and black flasks?',
        options: [
          'To make the experiment look more balanced for the photo',
          'So both flasks are the same distance away and receive equal radiant energy',
          'Because the black flask would melt if the bulb were closer to the silver one',
          'To keep the stop-clock warm during the investigation'
        ],
        correct: 1,
        explanation: 'Radiation spreads out with distance. Placing the bulb equally between both flasks ensures neither flask gets an unfair head start.'
      },
      {
        id: 'ws5',
        num: 5,
        prompt: 'Why are orange rubber stoppers pressed firmly into the tops of both flasks?',
        options: [
          'To change the color of the air inside each flask',
          'To stop heated air from escaping out the top and hold the thermometers in place',
          'To make the flasks heavier so they do not tip off the lab jacks',
          'To block light from hitting the shiny silver surface'
        ],
        correct: 1,
        explanation: 'Warm air rises (convection). Sealing the flasks traps the warm air so the thermometer accurately measures temperature rise.'
      },
      {
        id: 'ws6',
        num: 6,
        prompt: 'Why are the two flasks placed on adjustable lab jacks (scissor lifts)?',
        options: [
          'To keep both flasks aligned at the exact same height as the glowing bulb',
          'To shake the flasks gently so the air mixes',
          'To act as electrical plugs for the stop-clock',
          'To cool the bottom of the silver flask'
        ],
        correct: 0,
        explanation: 'Matching the height ensures both flasks line up directly with the center filament bulb.'
      }
    ],
    c: [
      {
        id: 'ws7',
        num: 7,
        prompt: 'According to the photo of the school stop-clock, how much time had passed when the readings were taken?',
        options: [
          '20 minutes and 16 seconds',
          '2 minutes and 1.66 seconds (02\' 01" 66)',
          '1 minute and 2.66 seconds',
          '21 minutes and 66 seconds'
        ],
        correct: 1,
        explanation: 'On the S.A.T.Z. stop-clock, the left digits show minutes (02\'), the middle digits show seconds (01"), and the small digits show hundredths (66).'
      },
      {
        id: 'ws8',
        num: 8,
        prompt: 'The silver flask thermometer reads 19.5°C and the dark flask reads 25.5°C. How much hotter is the dark flask?',
        options: [
          '4.0°C hotter',
          '5.0°C hotter',
          '6.0°C hotter',
          '45.0°C hotter'
        ],
        correct: 2,
        explanation: '25.5°C − 19.5°C = 6.0°C. The dark flask warmed up 6.0°C more than the silver flask!'
      }
    ]
  };

  const EXIT_QUESTIONS = [
    {
      id: 'ex1',
      num: 1,
      prompt: 'How did thermal energy travel across the air gap from the filament bulb to both flasks?',
      options: [
        'Conduction through direct glass-to-glass contact',
        'Thermal radiation (invisible infrared waves)',
        'Melting of the rubber stoppers',
        'Magnetism from the stop-clock'
      ],
      correct: 1,
      explanation: 'Because the flasks do not touch the bulb, heat reaches them mainly by infrared thermal radiation.'
    },
    {
      id: 'ex2',
      num: 2,
      prompt: 'A student repeats this experiment but accidentally places the dark flask closer to the bulb. Why is that a problem?',
      options: [
        'It makes the test unfair because distance and surface color are both changing',
        'It makes the silver flask absorb more radiation',
        'It stops the thermometer liquid from moving',
        'There is no problem; distance does not affect radiation'
      ],
      correct: 0,
      explanation: 'A fair scientific test changes only one independent variable at a time.'
    },
    {
      id: 'ex3',
      num: 3,
      prompt: 'On our Temperature vs. Time graph, how can you tell which flask heated up faster?',
      options: [
        'The line that is shorter along the x-axis',
        'The line with the steeper upward slope',
        'The line that stays flat near the bottom',
        'The thinner line on the screen'
      ],
      correct: 1,
      explanation: 'A steeper upward slope means a bigger temperature increase per minute!'
    },
    {
      id: 'ex4',
      num: 4,
      prompt: 'Which real-world design uses the SAME science as the shiny silver flask?',
      options: [
        'Painting solar thermal heater pipes matte black',
        'Wearing a black winter coat to stay warm in sunshine',
        'Using shiny silver foil emergency blankets to reflect body heat',
        'Paving parking lots with dark asphalt'
      ],
      correct: 2,
      explanation: 'Shiny silver surfaces reflect thermal radiation instead of absorbing or losing it quickly.'
    }
  ];

  /* ------------------------------------------------------------------------
     State Management
     ------------------------------------------------------------------------ */
  function createDefaultState() {
    return {
      activeStage: 'donow',
      prediction: null,
      predictionReason: '',
      predictionLocked: false,
      visitedLesson: false,
      visitedPlot: false,
      revealedTemps: false,
      silverGuess: '',
      blackGuess: '',
      studentName: '',
      studentDate: new Date().toISOString().slice(0, 10),
      studentPeriod: '',
      wsAnswers: {},
      wsChecked: false,
      showKey: false,
      cer: { claim: '', evidence: '', reasoning: '' },
      plotMode: 'actual',
      shadeGap: true,
      rows: DEFAULT_ROWS.map(r => ({ ...r })),
      exitAnswers: {},
      exitSubmitted: false,
      exitReflection: '',
      confidence: null,
      simTime: 2.0
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const base = createDefaultState();
      return {
        ...base,
        ...parsed,
        cer: { ...base.cer, ...(parsed.cer || {}) },
        rows: Array.isArray(parsed.rows) && parsed.rows.length >= 2 ? parsed.rows : base.rows
      };
    } catch {
      return createDefaultState();
    }
  }

  let state = loadState();
  let simTimer = null;
  let toastTimer = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in private browsing
    }
    updateProgress();
  }

  /* ------------------------------------------------------------------------
     DOM Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2500);
  }

  function formatClock(minutes) {
    const totalSec = Math.max(0, minutes * 60);
    const m = Math.floor(totalSec / 60);
    const s = Math.floor(totalSec % 60);
    const cs = Math.floor((totalSec - Math.floor(totalSec)) * 100);
    return `${String(m).padStart(2, '0')}' ${String(s).padStart(2, '0')}" ${String(cs).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ------------------------------------------------------------------------
     Stage Navigation & Progress
     ------------------------------------------------------------------------ */
  const STAGES = ['donow', 'lesson', 'worksheet', 'plot', 'exit'];

  function switchStage(stage, updateHash = true) {
    if (!STAGES.includes(stage)) stage = 'donow';
    state.activeStage = stage;
    if (stage === 'lesson') state.visitedLesson = true;
    if (stage === 'plot') state.visitedPlot = true;

    $$('.tab-btn').forEach(btn => {
      const active = btn.dataset.stage === stage;
      btn.setAttribute('aria-selected', String(active));
    });

    $$('.stage-panel').forEach(panel => {
      panel.classList.toggle('is-active', panel.id === `panel-${stage}`);
    });

    if (updateHash) {
      history.replaceState(null, '', `#${stage}`);
    }

    if (stage === 'plot') {
      renderChart();
      updateSimulatorUI(state.simTime);
    }
    if (stage === 'exit') {
      updatePredictionReview();
      updateSummaryReport();
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
    saveState();
  }

  function computeWorksheetScore() {
    const all = [...WORKSHEET_QUESTIONS.a, ...WORKSHEET_QUESTIONS.b, ...WORKSHEET_QUESTIONS.c];
    let score = 0;
    all.forEach(q => {
      if (state.wsAnswers[q.id] === q.correct) score++;
    });
    return { score, total: all.length };
  }

  function computeExitScore() {
    let score = 0;
    EXIT_QUESTIONS.forEach(q => {
      if (state.exitAnswers[q.id] === q.correct) score++;
    });
    return { score, total: EXIT_QUESTIONS.length };
  }

  function updateProgress() {
    const wsScore = computeWorksheetScore();
    const exitScore = computeExitScore();

    const doneMap = {
      donow: Boolean(state.predictionLocked),
      lesson: Boolean(state.visitedLesson && state.revealedTemps),
      worksheet: Boolean(state.wsChecked || Object.keys(state.wsAnswers).length === wsScore.total),
      plot: Boolean(state.visitedPlot || state.rows.some(r => r.source === 'custom')),
      exit: Boolean(state.exitSubmitted)
    };

    const doneCount = Object.values(doneMap).filter(Boolean).length;
    $('#progress-label').textContent = `${doneCount} / 5 complete`;
    $('#progress-fill').style.width = `${(doneCount / 5) * 100}%`;

    STAGES.forEach(s => {
      const tab = $(`#tab-${s}`);
      if (tab) tab.classList.toggle('is-done', doneMap[s]);
    });

    $('#ws-score-pill').textContent = `Score: ${wsScore.score} / ${wsScore.total}`;
    $('#exit-score-pill').textContent = `Exit Score: ${exitScore.score} / ${exitScore.total}`;
  }

  /* ------------------------------------------------------------------------
     Stage 1: Do Now
     ------------------------------------------------------------------------ */
  function initDoNow() {
    $$('[data-predict]').forEach(card => {
      card.addEventListener('click', () => {
        state.prediction = card.dataset.predict;
        renderDoNow();
        saveState();
      });
    });

    $('#donow-reason').addEventListener('input', e => {
      state.predictionReason = e.target.value;
      saveState();
    });

    $('#btn-save-prediction').addEventListener('click', () => {
      if (!state.prediction) {
        showToast('Pick a flask prediction first!');
        return;
      }
      state.predictionLocked = true;
      renderDoNow();
      saveState();
      showToast('Prediction locked in! Head to Stage 2 to investigate.');
    });

    renderDoNow();
  }

  function renderDoNow() {
    $$('[data-predict]').forEach(card => {
      card.classList.toggle('is-selected', card.dataset.predict === state.prediction);
    });
    const reasonEl = $('#donow-reason');
    if (reasonEl.value !== state.predictionReason) {
      reasonEl.value = state.predictionReason;
    }
    const labels = {
      silver: 'Shiny Silver Flask',
      dark: 'Dark (Black) Flask',
      same: 'Both the Same'
    };
    const status = $('#prediction-status');
    if (state.predictionLocked && state.prediction) {
      status.innerHTML = `Saved: <strong style="color:var(--success);">${labels[state.prediction]}</strong> ✓`;
    } else if (state.prediction) {
      status.textContent = `Selected: ${labels[state.prediction]} — click to lock in.`;
    } else {
      status.textContent = '';
    }
  }

  /* ------------------------------------------------------------------------
     Stage 2: Main Lesson (Hotspots & Thermometer Practice)
     ------------------------------------------------------------------------ */
  function initLesson() {
    const pillsWrap = $('#hotspot-pills');
    pillsWrap.innerHTML = HOTSPOTS.map(h =>
      `<button type="button" class="mini-pill" data-pin-jump="${h.id}">${h.id}. ${escapeHtml(h.short)}</button>`
    ).join('');

    $$('.hotspot-pin').forEach(btn => {
      btn.addEventListener('click', () => selectPin(Number(btn.dataset.pin)));
    });

    $$('[data-pin-jump]').forEach(btn => {
      btn.addEventListener('click', () => selectPin(Number(btn.dataset.pinJump)));
    });

    selectPin(1);

    $('#btn-check-silver').addEventListener('click', () => checkThermGuess('silver'));
    $('#btn-check-black').addEventListener('click', () => checkThermGuess('black'));
    $('#btn-reveal-temps').addEventListener('click', () => {
      state.revealedTemps = true;
      renderRevealedTemps();
      saveState();
      showToast('Revealed: Silver 19.5°C vs. Dark 25.5°C (+6.0°C gap!)');
    });

    $('#guess-silver').value = state.silverGuess;
    $('#guess-black').value = state.blackGuess;
    renderRevealedTemps();
  }

  function selectPin(id) {
    const h = HOTSPOTS.find(x => x.id === id) || HOTSPOTS[0];
    $('#pin-badge').textContent = h.badge;
    $('#pin-title').textContent = h.title;
    $('#pin-desc').textContent = h.desc;
    $('#pin-science').textContent = h.science;

    $$('.hotspot-pin').forEach(pin => pin.classList.toggle('is-active', Number(pin.dataset.pin) === h.id));
    $$('[data-pin-jump]').forEach(p => p.classList.toggle('is-active', Number(p.dataset.pinJump) === h.id));
  }

  function checkThermGuess(which) {
    const input = $(`#guess-${which}`);
    const fb = $(`#${which}-read-feedback`);
    const target = which === 'silver' ? PHOTO_DATA.silverTemp : PHOTO_DATA.blackTemp;
    const val = parseFloat(input.value);

    if (which === 'silver') state.silverGuess = input.value;
    else state.blackGuess = input.value;

    if (Number.isNaN(val)) {
      fb.className = 'q-feedback is-visible bad';
      fb.textContent = 'Type a temperature number first (each small tick mark is 1°C).';
      return;
    }

    const diff = Math.abs(val - target);
    if (diff <= 0.5) {
      fb.className = 'q-feedback is-visible ok';
      fb.textContent = `Spot on! The photo reads about ${target.toFixed(1)}°C.`;
      $(`#reveal-${which}`).textContent = `${target.toFixed(1)} °C`;
      $(`#reveal-${which}`).classList.remove('is-hidden');
      if (
        $('#reveal-silver').textContent.includes('19.5') &&
        $('#reveal-black').textContent.includes('25.5')
      ) {
        state.revealedTemps = true;
        renderRevealedTemps();
      }
    } else if (diff <= 1.5) {
      fb.className = 'q-feedback is-visible bad';
      fb.textContent = `Very close! Look closely at the top of the blue line between the tick marks (target is ${val < target ? 'slightly higher' : 'slightly lower'}).`;
    } else {
      fb.className = 'q-feedback is-visible bad';
      fb.textContent = `Not quite — count up from the 10°C or 20°C label (1°C per tick). Hint: it is ${val < target ? 'higher' : 'lower'} than ${val}°C.`;
    }
    saveState();
  }

  function renderRevealedTemps() {
    const footer = $('#footer-readings');
    if (state.revealedTemps) {
      $('#reveal-silver').textContent = `${PHOTO_DATA.silverTemp.toFixed(1)} °C`;
      $('#reveal-silver').classList.remove('is-hidden');
      $('#reveal-black').textContent = `${PHOTO_DATA.blackTemp.toFixed(1)} °C`;
      $('#reveal-black').classList.remove('is-hidden');
      $('#temp-diff-banner').style.display = 'flex';
      $('#btn-reveal-temps').textContent = 'Readings Revealed ✓';
      if (footer) {
        footer.innerHTML = `Photo readings at <strong>02'01"66</strong>: Silver <strong>19.5°C</strong> &middot; Dark <strong>25.5°C</strong>`;
      }
    } else {
      $('#reveal-silver').textContent = '??.? °C';
      $('#reveal-silver').classList.add('is-hidden');
      $('#reveal-black').textContent = '??.? °C';
      $('#reveal-black').classList.add('is-hidden');
      $('#temp-diff-banner').style.display = 'none';
      $('#btn-reveal-temps').textContent = 'Reveal Both Readings';
      if (footer) {
        footer.innerHTML = `Stop-clock photo time: <strong>02'01"66</strong> &middot; Explore Stage 2 to reveal readings`;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Stage 3: Setup Worksheet
     ------------------------------------------------------------------------ */
  function renderMCQGroup(containerId, questions, answersMap, isChecked, showKey, onChange) {
    const container = $(containerId);
    container.innerHTML = questions.map(q => {
      const picked = answersMap[q.id];
      let blockClass = 'question-block';
      let feedbackClass = 'q-feedback';
      let feedbackHtml = '';

      if (showKey) {
        feedbackClass += ' is-visible key';
        feedbackHtml = `<strong>Answer Key:</strong> Option ${String.fromCharCode(65 + q.correct)} — ${escapeHtml(q.explanation)}`;
      } else if (isChecked) {
        if (picked === q.correct) {
          blockClass += ' is-correct';
          feedbackClass += ' is-visible ok';
          feedbackHtml = `<strong>Correct!</strong> ${escapeHtml(q.explanation)}`;
        } else {
          blockClass += ' is-incorrect';
          feedbackClass += ' is-visible bad';
          feedbackHtml = picked === undefined
            ? `<strong>Not answered yet.</strong> Hint: try selecting one of the choices above.`
            : `<strong>Keep trying.</strong> ${escapeHtml(q.explanation)}`;
        }
      }

      const optsHtml = q.options.map((opt, idx) => `
        <label class="radio-option ${picked === idx ? 'is-picked' : ''}">
          <input type="radio" name="${q.id}" value="${idx}" ${picked === idx ? 'checked' : ''} />
          <span><strong>${String.fromCharCode(65 + idx)}.</strong> ${escapeHtml(opt)}</span>
        </label>
      `).join('');

      return `
        <div class="${blockClass}" data-qid="${q.id}">
          <p class="q-prompt"><span class="q-num">Q${q.num}</span><span>${escapeHtml(q.prompt)}</span></p>
          <div class="radio-group">${optsHtml}</div>
          <div class="${feedbackClass}">${feedbackHtml}</div>
        </div>
      `;
    }).join('');

    $$('input[type="radio"]', container).forEach(input => {
      input.addEventListener('change', () => onChange(input.name, Number(input.value)));
    });
  }

  function renderWorksheet() {
    const handle = (qid, val) => {
      state.wsAnswers[qid] = val;
      renderWorksheet();
      saveState();
    };
    renderMCQGroup('#ws-part-a', WORKSHEET_QUESTIONS.a, state.wsAnswers, state.wsChecked, state.showKey, handle);
    renderMCQGroup('#ws-part-b', WORKSHEET_QUESTIONS.b, state.wsAnswers, state.wsChecked, state.showKey, handle);
    renderMCQGroup('#ws-part-c', WORKSHEET_QUESTIONS.c, state.wsAnswers, state.wsChecked, state.showKey, handle);

    $('#cer-key-box').style.display = state.showKey ? 'flex' : 'none';
    $('#btn-toggle-key').textContent = state.showKey ? 'Hide Answer Key' : 'Show Answer Key';
  }

  function initWorksheet() {
    $('#student-name').value = state.studentName;
    $('#student-date').value = state.studentDate;
    $('#student-period').value = state.studentPeriod;
    $('#cer-claim').value = state.cer.claim;
    $('#cer-evidence').value = state.cer.evidence;
    $('#cer-reasoning').value = state.cer.reasoning;

    $('#student-name').addEventListener('input', e => { state.studentName = e.target.value; saveState(); });
    $('#student-date').addEventListener('input', e => { state.studentDate = e.target.value; saveState(); });
    $('#student-period').addEventListener('input', e => { state.studentPeriod = e.target.value; saveState(); });
    $('#cer-claim').addEventListener('input', e => { state.cer.claim = e.target.value; saveState(); });
    $('#cer-evidence').addEventListener('input', e => { state.cer.evidence = e.target.value; saveState(); });
    $('#cer-reasoning').addEventListener('input', e => { state.cer.reasoning = e.target.value; saveState(); });

    $('#btn-check-ws').addEventListener('click', () => {
      state.wsChecked = true;
      state.showKey = false;
      renderWorksheet();
      saveState();
      const { score, total } = computeWorksheetScore();
      showToast(`Worksheet checked: ${score} / ${total} correct!`);
    });

    $('#btn-toggle-key').addEventListener('click', () => {
      state.showKey = !state.showKey;
      renderWorksheet();
      saveState();
    });

    $('#btn-print-ws').addEventListener('click', () => window.print());

    renderWorksheet();
  }

  /* ------------------------------------------------------------------------
     Stage 4: Temperature vs. Time SVG Plot, Table, & Live Simulator
     ------------------------------------------------------------------------ */
  function getSortedRows() {
    return [...state.rows]
      .filter(r => Number.isFinite(r.t) && Number.isFinite(r.silver) && Number.isFinite(r.dark))
      .sort((a, b) => a.t - b.t);
  }

  function interpolateAt(rows, time) {
    if (!rows.length) return { silver: 18, dark: 18 };
    if (time <= rows[0].t) return { silver: rows[0].silver, dark: rows[0].dark };
    if (time >= rows[rows.length - 1].t) {
      const last = rows[rows.length - 1];
      return { silver: last.silver, dark: last.dark };
    }
    for (let i = 0; i < rows.length - 1; i++) {
      const a = rows[i];
      const b = rows[i + 1];
      if (time >= a.t && time <= b.t) {
        const span = b.t - a.t || 1;
        const frac = (time - a.t) / span;
        return {
          silver: a.silver + (b.silver - a.silver) * frac,
          dark: a.dark + (b.dark - a.dark) * frac
        };
      }
    }
    return { silver: rows[0].silver, dark: rows[0].dark };
  }

  function updateKPIs(rows) {
    if (rows.length < 2) return;
    const first = rows[0];
    const last = rows[rows.length - 1];
    const dt = Math.max(0.01, last.t - first.t);

    const darkRise = last.dark - first.dark;
    const silverRise = last.silver - first.silver;

    $('#kpi-dark-rise').textContent = `${darkRise >= 0 ? '+' : ''}${darkRise.toFixed(1)}°C`;
    $('#kpi-dark-rate').textContent = `${(darkRise / dt).toFixed(2)} °C/min avg`;

    $('#kpi-silver-rise').textContent = `${silverRise >= 0 ? '+' : ''}${silverRise.toFixed(1)}°C`;
    $('#kpi-silver-rate').textContent = `${(silverRise / dt).toFixed(2)} °C/min avg`;

    const at2 = interpolateAt(rows, 2);
    const gap2 = at2.dark - at2.silver;
    $('#kpi-gap-2m').textContent = `${gap2 >= 0 ? '+' : ''}${gap2.toFixed(1)}°C`;

    let maxGap = -Infinity;
    let maxGapT = 0;
    rows.forEach(r => {
      const g = r.dark - r.silver;
      if (g > maxGap) {
        maxGap = g;
        maxGapT = r.t;
      }
    });
    $('#kpi-max-gap').textContent = `${maxGap >= 0 ? '+' : ''}${maxGap.toFixed(1)}°C`;
    $('#kpi-max-gap-time').textContent = `at ${maxGapT} min`;
  }

  function renderChart() {
    const svg = $('#temp-chart-svg');
    const rows = getSortedRows();
    if (rows.length < 2) {
      svg.innerHTML = `<text x="340" y="195" text-anchor="middle" fill="#6c757f" font-family="Plus Jakarta Sans" font-size="14">Add at least 2 time points to draw the graph.</text>`;
      return;
    }

    updateKPIs(rows);

    const isDelta = state.plotMode === 'delta';
    const baseSilver = rows[0].silver;
    const baseDark = rows[0].dark;

    const data = rows.map(r => ({
      ...r,
      ySilver: isDelta ? r.silver - baseSilver : r.silver,
      yDark: isDelta ? r.dark - baseDark : r.dark
    }));

    $('#chart-title').textContent = isDelta
      ? 'Temperature Elevation ΔT (°C) vs. Time (minutes)'
      : 'Temperature (°C) vs. Time (minutes)';

    // Chart geometry
    const W = 680;
    const H = 390;
    const pad = { top: 28, right: 34, bottom: 58, left: 66 };
    const cw = W - pad.left - pad.right;
    const ch = H - pad.top - pad.bottom;

    const minX = Math.min(...data.map(d => d.t));
    const maxX = Math.max(...data.map(d => d.t));
    const xSpan = Math.max(1, maxX - minX);

    const allYs = data.flatMap(d => [d.ySilver, d.yDark]);
    const rawMinY = Math.min(...allYs);
    const rawMaxY = Math.max(...allYs);

    let yMin, yMax, yStep;
    if (isDelta) {
      yMin = Math.min(0, Math.floor(rawMinY / 2) * 2);
      yMax = Math.max(4, Math.ceil((rawMaxY + 1.5) / 2) * 2);
      yStep = yMax - yMin > 16 ? 4 : 2;
    } else {
      yMin = Math.floor((rawMinY - 1.5) / 2) * 2;
      yMax = Math.ceil((rawMaxY + 2) / 2) * 2;
      const span = yMax - yMin;
      yStep = span > 24 ? 5 : span > 14 ? 4 : 2;
    }

    const sx = x => pad.left + ((x - minX) / xSpan) * cw;
    const sy = y => pad.top + ch - ((y - yMin) / Math.max(1, yMax - yMin)) * ch;

    // Horizontal gridlines & y labels
    let gridHtml = '';
    for (let y = yMin; y <= yMax + 0.001; y += yStep) {
      const py = sy(y);
      gridHtml += `
        <line x1="${pad.left}" y1="${py}" x2="${pad.left + cw}" y2="${py}" stroke="${y === 0 ? '#b7aea0' : '#ece7de'}" stroke-width="${y === 0 ? 1.5 : 1}" />
        <text x="${pad.left - 10}" y="${py + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#5e6772">${y.toFixed(0)}°</text>
      `;
    }

    // Vertical gridlines & x labels
    const xStep = xSpan <= 10 ? 1 : xSpan <= 20 ? 2 : Math.ceil(xSpan / 10);
    for (let x = Math.ceil(minX); x <= Math.floor(maxX); x += xStep) {
      const px = sx(x);
      gridHtml += `
        <line x1="${px}" y1="${pad.top}" x2="${px}" y2="${pad.top + ch}" stroke="#f1ece3" stroke-width="1" />
        <text x="${px}" y="${pad.top + ch + 20}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" fill="#5e6772">${x}</text>
      `;
    }

    // Paths
    const darkPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${sx(d.t).toFixed(2)},${sy(d.yDark).toFixed(2)}`).join(' ');
    const silverPath = data.map((d, i) => `${i === 0 ? 'M' : 'L'}${sx(d.t).toFixed(2)},${sy(d.ySilver).toFixed(2)}`).join(' ');

    // Shaded gap polygon between dark and silver curves
    let gapAreaHtml = '';
    if (state.shadeGap) {
      const fwd = data.map(d => `${sx(d.t).toFixed(2)},${sy(d.yDark).toFixed(2)}`).join(' ');
      const bwd = [...data].reverse().map(d => `${sx(d.t).toFixed(2)},${sy(d.ySilver).toFixed(2)}`).join(' ');
      gapAreaHtml = `<polygon points="${fwd} ${bwd}" fill="rgba(217, 107, 39, 0.14)" stroke="none" />`;
    }

    // Photo callout guide line at t = 2 if in range
    const photoRow = data.find(d => d.source === 'photo');
    let photoLineHtml = '';
    if (photoRow) {
      const px = sx(photoRow.t);
      photoLineHtml = `
        <line x1="${px}" y1="${pad.top}" x2="${px}" y2="${pad.top + ch}" stroke="#d96b27" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7" />
        <rect x="${px - 44}" y="${pad.top - 22}" width="88" height="19" rx="9" fill="#fcebdf" stroke="#ebb993" stroke-width="1" />
        <text x="${px}" y="${pad.top - 9}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="9.8" font-weight="700" fill="#a6440a">Lab Photo (2m)</text>
      `;
    }

    // Active simulator vertical marker
    const clampedSim = Math.min(maxX, Math.max(minX, state.simTime));
    const simX = sx(clampedSim);
    const simMarkerHtml = `<line id="chart-sim-cursor" x1="${simX}" y1="${pad.top}" x2="${simX}" y2="${pad.top + ch}" stroke="#167ec4" stroke-width="1.8" opacity="0.75" />`;

    // End-of-line labels
    const last = data[data.length - 1];
    const lastX = sx(last.t);
    const darkEndY = sy(last.yDark);
    const silverEndY = sy(last.ySilver);
    const labelOffset = Math.abs(darkEndY - silverEndY) < 16 ? -8 : 0;

    // Points
    const pointsHtml = data.map((d, i) => {
      const px = sx(d.t);
      const pyd = sy(d.yDark);
      const pys = sy(d.ySilver);
      const isPhoto = d.source === 'photo';
      return `
        <circle cx="${px}" cy="${pyd}" r="${isPhoto ? 6.5 : 4.2}" fill="${isPhoto ? '#fff' : '#20262e'}" stroke="${isPhoto ? '#d96b27' : '#fff'}" stroke-width="${isPhoto ? 2.8 : 1.5}" />
        <circle cx="${px}" cy="${pys}" r="${isPhoto ? 6.5 : 4.2}" fill="${isPhoto ? '#fff' : '#6c8094'}" stroke="${isPhoto ? '#d96b27' : '#fff'}" stroke-width="${isPhoto ? 2.8 : 1.5}" />
        <rect x="${px - 18}" y="${pad.top}" width="36" height="${ch}" fill="transparent" class="chart-hit" data-idx="${i}" style="cursor:crosshair;" />
      `;
    }).join('');

    svg.innerHTML = `
      ${gridHtml}
      <line x1="${pad.left}" y1="${pad.top}" x2="${pad.left}" y2="${pad.top + ch}" stroke="#7f858c" stroke-width="1.5" />
      <line x1="${pad.left}" y1="${pad.top + ch}" x2="${pad.left + cw}" y2="${pad.top + ch}" stroke="#7f858c" stroke-width="1.5" />
      ${photoLineHtml}
      ${gapAreaHtml}
      ${simMarkerHtml}
      <path d="${silverPath}" fill="none" stroke="#6c8094" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      <path d="${darkPath}" fill="none" stroke="#20262e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      ${pointsHtml}
      <text x="${lastX + 6}" y="${darkEndY + 4 + labelOffset}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#20262e">Dark</text>
      <text x="${lastX + 6}" y="${silverEndY + 4 - labelOffset}" font-family="Plus Jakarta Sans, sans-serif" font-size="11" font-weight="700" fill="#5b6f83">Silver</text>

      <!-- Axis Titles -->
      <text x="${pad.left + cw / 2}" y="${H - 12}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#1e2328">Time (minutes)</text>
      <text x="19" y="${pad.top + ch / 2}" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="13" font-weight="700" fill="#1e2328" transform="rotate(-90 19 ${pad.top + ch / 2})">${isDelta ? 'Temperature Elevation ΔT (°C)' : 'Temperature (°C)'}</text>
    `;

    // Tooltip interactions
    const tooltip = $('#chart-tooltip');
    const wrap = $('#chart-wrap');
    $$('.chart-hit', svg).forEach(hit => {
      const showTip = () => {
        const d = data[Number(hit.dataset.idx)];
        const gap = d.dark - d.silver;
        const srcLabel = d.source === 'photo' ? '★ Lab Photo' : d.source === 'custom' ? 'Edited' : 'Calibrated model';
        tooltip.innerHTML = `
          <div style="color:#ffca94; font-weight:700; margin-bottom:2px;">t = ${d.t} min · ${srcLabel}</div>
          <div>Dark: &nbsp;&nbsp;<strong>${d.dark.toFixed(1)}°C</strong> (${(d.dark - baseDark) >= 0 ? '+' : ''}${(d.dark - baseDark).toFixed(1)}°)</div>
          <div>Silver: <strong>${d.silver.toFixed(1)}°C</strong> (${(d.silver - baseSilver) >= 0 ? '+' : ''}${(d.silver - baseSilver).toFixed(1)}°)</div>
          <div style="margin-top:3px; padding-top:3px; border-top:1px solid rgba(255,255,255,0.18);">Gap: <strong>${gap >= 0 ? '+' : ''}${gap.toFixed(1)}°C</strong></div>
        `;
        const rect = wrap.getBoundingClientRect();
        const pxRatio = sx(d.t) / W;
        let left = pxRatio * rect.width + 14;
        if (left + 180 > rect.width) left = pxRatio * rect.width - 185;
        tooltip.style.left = `${Math.max(8, left)}px`;
        tooltip.style.top = '42px';
        tooltip.classList.add('is-visible');
      };
      hit.addEventListener('mouseenter', showTip);
      hit.addEventListener('click', showTip);
      hit.addEventListener('mouseleave', () => tooltip.classList.remove('is-visible'));
    });

    // Update simulator range to match dataset
    const slider = $('#sim-slider');
    slider.min = String(minX);
    slider.max = String(maxX);
  }

  function renderDataTable() {
    const tbody = $('#data-table-body');
    const rows = getSortedRows();
    const baseSilver = rows.length ? rows[0].silver : 18;
    const baseDark = rows.length ? rows[0].dark : 18;

    // Keep track of original index for editing
    const indexed = state.rows
      .map((r, origIdx) => ({ r, origIdx }))
      .sort((a, b) => a.r.t - b.r.t);

    tbody.innerHTML = indexed.map(({ r, origIdx }) => {
      const ds = r.silver - baseSilver;
      const dd = r.dark - baseDark;
      const gap = r.dark - r.silver;
      const tagClass = r.source === 'photo' ? 'photo' : 'model';
      const tagText = r.source === 'photo' ? 'Photo 02:01.66' : r.source === 'custom' ? 'Edited' : 'Model';
      return `
        <tr class="${r.source === 'photo' ? 'is-photo-row' : ''}">
          <td><input type="number" step="0.5" min="0" max="60" value="${r.t}" data-row="${origIdx}" data-col="t" aria-label="Time in minutes" /></td>
          <td><input type="number" step="0.1" min="0" max="100" value="${r.silver.toFixed(1)}" data-row="${origIdx}" data-col="silver" aria-label="Silver flask temperature" /></td>
          <td><input type="number" step="0.1" min="0" max="100" value="${r.dark.toFixed(1)}" data-row="${origIdx}" data-col="dark" aria-label="Dark flask temperature" /></td>
          <td class="mono-num" style="color:var(--silver-flask);">${ds >= 0 ? '+' : ''}${ds.toFixed(1)}</td>
          <td class="mono-num" style="color:var(--dark-flask);">${dd >= 0 ? '+' : ''}${dd.toFixed(1)}</td>
          <td class="mono-num" style="color:${gap >= 0 ? 'var(--heat)' : 'var(--therm-blue)'};">${gap >= 0 ? '+' : ''}${gap.toFixed(1)}°C</td>
          <td><span class="source-tag ${tagClass}">${tagText}</span></td>
          <td>${state.rows.length > 2 ? `<button type="button" class="row-del-btn" data-del="${origIdx}" title="Remove row" aria-label="Remove row">✕</button>` : ''}</td>
        </tr>
      `;
    }).join('');

    $$('input[data-row]', tbody).forEach(inp => {
      inp.addEventListener('change', () => {
        const idx = Number(inp.dataset.row);
        const col = inp.dataset.col;
        const val = parseFloat(inp.value);
        if (Number.isNaN(val)) return;
        state.rows[idx][col] = val;
        if (col !== 't' && state.rows[idx].source !== 'photo') {
          state.rows[idx].source = 'custom';
        }
        renderDataTable();
        renderChart();
        updateSimulatorUI(state.simTime);
        saveState();
      });
    });

    $$('[data-del]', tbody).forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.del);
        state.rows.splice(idx, 1);
        renderDataTable();
        renderChart();
        updateSimulatorUI(state.simTime);
        saveState();
      });
    });
  }

  function updateSimulatorUI(time) {
    const rows = getSortedRows();
    if (!rows.length) return;
    const minT = rows[0].t;
    const maxT = rows[rows.length - 1].t;
    state.simTime = Math.min(maxT, Math.max(minT, time));

    const vals = interpolateAt(rows, state.simTime);
    $('#sim-slider').value = String(state.simTime);
    $('#sim-time-label').textContent = `${state.simTime.toFixed(1)} min`;
    $('#sim-clock').textContent = formatClock(state.simTime);

    $('#sim-temp-silver').textContent = `${vals.silver.toFixed(1)}°`;
    $('#sim-temp-dark').textContent = `${vals.dark.toFixed(1)}°`;

    // Scale thermometer liquid bars (range 15°C..40°C maps to height 4..44)
    const mapBar = temp => {
      const pct = Math.min(1, Math.max(0.08, (temp - 14) / 26));
      return pct * 44;
    };
    const hS = mapBar(vals.silver);
    const hD = mapBar(vals.dark);
    const sBar = $('#sim-therm-silver');
    const dBar = $('#sim-therm-dark');
    sBar.setAttribute('y', String(58 - hS));
    sBar.setAttribute('height', String(hS));
    dBar.setAttribute('y', String(58 - hD));
    dBar.setAttribute('height', String(hD));

    // Bulb glow intensity when time > 0
    const isOn = state.simTime > 0.01;
    $('#sim-glow').setAttribute('opacity', isOn ? '0.95' : '0.15');
    $('#sim-bulb-glass').setAttribute('fill', isOn ? '#fff2b0' : '#dcd9ce');
    $('#sim-filament').setAttribute('stroke', isOn ? '#ff6a00' : '#8a7459');

    // Gap caption
    const gap = vals.dark - vals.silver;
    const photoTag = Math.abs(state.simTime - 2) < 0.06 ? ' (Matches lab photo!)' : '';
    $('#sim-gap-caption').innerHTML = `At <strong>${state.simTime.toFixed(1)} min</strong>, Dark is <strong>${gap >= 0 ? '+' : ''}${gap.toFixed(1)}°C</strong> ${gap >= 0 ? 'warmer' : 'cooler'} than Silver${photoTag}.`;

    // Move blue cursor line on SVG chart if rendered
    const cursor = $('#chart-sim-cursor');
    if (cursor && rows.length >= 2) {
      const W = 680;
      const cw = W - 66 - 34;
      const xSpan = Math.max(1, maxT - minT);
      const px = 66 + ((state.simTime - minT) / xSpan) * cw;
      cursor.setAttribute('x1', String(px));
      cursor.setAttribute('x2', String(px));
    }
  }

  function stopSimulator() {
    if (simTimer) {
      clearInterval(simTimer);
      simTimer = null;
    }
    $('#btn-sim-play').textContent = 'Play';
  }

  function initPlot() {
    $$('[data-plot-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.plotMode = btn.dataset.plotMode;
        $$('[data-plot-mode]').forEach(b => b.classList.toggle('is-active', b.dataset.plotMode === state.plotMode));
        renderChart();
        saveState();
      });
    });
    $$('[data-plot-mode]').forEach(b => b.classList.toggle('is-active', b.dataset.plotMode === state.plotMode));

    const gapToggle = $('#toggle-gap-area');
    gapToggle.checked = state.shadeGap;
    gapToggle.addEventListener('change', () => {
      state.shadeGap = gapToggle.checked;
      renderChart();
      saveState();
    });

    $('#btn-add-row').addEventListener('click', () => {
      const rows = getSortedRows();
      const last = rows[rows.length - 1] || { t: 0, silver: 18, dark: 18 };
      state.rows.push({
        t: Number((last.t + 2).toFixed(1)),
        silver: Number((last.silver + 0.5).toFixed(1)),
        dark: Number((last.dark + 1.0).toFixed(1)),
        source: 'custom'
      });
      renderDataTable();
      renderChart();
      saveState();
      showToast('Added a new row — edit the numbers to plot your measurement!');
    });

    $('#btn-reset-data').addEventListener('click', () => {
      state.rows = DEFAULT_ROWS.map(r => ({ ...r }));
      state.simTime = 2;
      renderDataTable();
      renderChart();
      updateSimulatorUI(2);
      saveState();
      showToast('Reset to calibrated lab-photo data.');
    });

    $('#btn-export-csv').addEventListener('click', () => {
      const rows = getSortedRows();
      const baseS = rows[0].silver;
      const baseD = rows[0].dark;
      const lines = ['Time (min),Silver Flask (C),Dark Flask (C),Silver Elevation dT (C),Dark Elevation dT (C),Difference Dark-Silver (C),Source'];
      rows.forEach(r => {
        lines.push([
          r.t,
          r.silver.toFixed(1),
          r.dark.toFixed(1),
          (r.silver - baseS).toFixed(1),
          (r.dark - baseD).toFixed(1),
          (r.dark - r.silver).toFixed(1),
          r.source
        ].join(','));
      });
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'thermal-radiation-lab-data.csv';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded CSV spreadsheet!');
    });

    $('#sim-slider').addEventListener('input', e => {
      stopSimulator();
      updateSimulatorUI(parseFloat(e.target.value));
    });

    $('#btn-sim-2m').addEventListener('click', () => {
      stopSimulator();
      updateSimulatorUI(2);
      saveState();
    });

    $('#btn-sim-reset').addEventListener('click', () => {
      stopSimulator();
      updateSimulatorUI(0);
      saveState();
    });

    $('#btn-sim-play').addEventListener('click', () => {
      if (simTimer) {
        stopSimulator();
        return;
      }
      const rows = getSortedRows();
      const maxT = rows[rows.length - 1].t;
      if (state.simTime >= maxT - 0.05) state.simTime = rows[0].t;
      $('#btn-sim-play').textContent = 'Pause';
      simTimer = setInterval(() => {
        const next = state.simTime + 0.1;
        if (next >= maxT) {
          updateSimulatorUI(maxT);
          stopSimulator();
        } else {
          updateSimulatorUI(next);
        }
      }, 65);
    });

    renderDataTable();
    renderChart();
    updateSimulatorUI(state.simTime);
  }

  /* ------------------------------------------------------------------------
     Stage 5: Exit Ticket & Summary Report
     ------------------------------------------------------------------------ */
  function renderExitQuestions() {
    renderMCQGroup(
      '#exit-questions-container',
      EXIT_QUESTIONS,
      state.exitAnswers,
      state.exitSubmitted,
      false,
      (qid, val) => {
        state.exitAnswers[qid] = val;
        renderExitQuestions();
        updateSummaryReport();
        saveState();
      }
    );
  }

  function updatePredictionReview() {
    const card = $('#prediction-review-card');
    const text = $('#prediction-review-text');
    const labels = {
      silver: 'the Shiny Silver Flask',
      dark: 'the Dark (Black) Flask',
      same: 'Both the Same'
    };

    if (!state.prediction) {
      card.className = 'callout info';
      text.innerHTML = 'Head back to <strong>Stage 1 (Do Now)</strong> to lock in a prediction so you can compare it with the lab evidence!';
      return;
    }

    if (state.prediction === 'dark') {
      card.className = 'callout success';
      text.innerHTML = `<strong>Prediction Confirmed!</strong> In the Do Now, you predicted <strong>${labels[state.prediction]}</strong> would heat up faster — and the thermometer photos proved it: <strong>25.5°C</strong> vs. <strong>19.5°C</strong> at <code>02'01"66</code>!`;
    } else {
      card.className = 'callout warn';
      text.innerHTML = `<strong>Awesome Scientific Revision!</strong> In the Do Now, you predicted <strong>${labels[state.prediction]}</strong>. Real evidence showed the <strong>Dark (Black) Flask</strong> actually warmed much faster (<strong>25.5°C</strong> vs. <strong>19.5°C</strong> at <code>02'01"66</code>). Updating ideas from evidence is what real scientists do!`;
    }
  }

  function updateSummaryReport() {
    const ws = computeWorksheetScore();
    const ex = computeExitScore();
    const predMap = { silver: 'Silver Flask', dark: 'Dark Flask', same: 'Same Temp' };

    $('#sum-pred').textContent = state.prediction ? predMap[state.prediction] : 'Not set';
    $('#sum-ws').textContent = `${ws.score} / ${ws.total}`;
    $('#sum-exit').textContent = `${ex.score} / ${ex.total}`;

    const name = state.studentName.trim();
    $('#summary-heading').textContent = name ? `Great work, ${name}!` : 'Great work, Scientist!';
    $('#summary-sub').textContent = state.exitSubmitted
      ? `Report ready for ${state.studentDate || 'today'}${state.studentPeriod ? ` (Period ${state.studentPeriod})` : ''}. Copy or print to turn in!`
      : 'Submit your Exit Ticket above to complete your turn-in report.';
  }

  function initExit() {
    renderExitQuestions();

    $('#exit-reflection').value = state.exitReflection;
    $('#exit-reflection').addEventListener('input', e => {
      state.exitReflection = e.target.value;
      saveState();
    });

    $$('[data-conf]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.confidence = Number(btn.dataset.conf);
        $$('[data-conf]').forEach(b => b.classList.toggle('is-selected', Number(b.dataset.conf) === state.confidence));
        saveState();
      });
    });
    if (state.confidence) {
      $$('[data-conf]').forEach(b => b.classList.toggle('is-selected', Number(b.dataset.conf) === state.confidence));
    }

    $('#btn-submit-exit').addEventListener('click', () => {
      state.exitSubmitted = true;
      renderExitQuestions();
      updateSummaryReport();
      saveState();
      const { score, total } = computeExitScore();
      showToast(`Exit Ticket submitted! Score: ${score} / ${total}`);
    });

    $('#btn-copy-summary').addEventListener('click', async () => {
      const ws = computeWorksheetScore();
      const ex = computeExitScore();
      const predMap = { silver: 'Silver Flask', dark: 'Dark Flask', same: 'Both the Same' };
      const lines = [
        'THERMAL RADIATION LAB — GRADE 6 SUMMARY',
        `Student: ${state.studentName || '(not entered)'}`,
        `Date: ${state.studentDate || '(not entered)'} | Period: ${state.studentPeriod || '-'}`,
        `Do Now Prediction: ${state.prediction ? predMap[state.prediction] : '(none)'}`,
        `Worksheet Score: ${ws.score} / ${ws.total}`,
        `Exit Ticket Score: ${ex.score} / ${ex.total}`,
        `Confidence: ${state.confidence ? `${state.confidence} / 4` : '-'}`,
        `Photo Readings (02'01"66): Silver 19.5°C, Dark 25.5°C (Gap +6.0°C)`,
        `CER Claim: ${state.cer.claim || '-'}`,
        `Exit Takeaway: ${state.exitReflection || '-'}`
      ];
      try {
        await navigator.clipboard.writeText(lines.join('\n'));
        showToast('Summary copied to clipboard!');
      } catch {
        showToast('Could not copy automatically — please use Print Report.');
      }
    });

    $('#btn-print-exit').addEventListener('click', () => window.print());

    updatePredictionReview();
    updateSummaryReport();
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    // Stage tabs & Next/Back buttons
    $$('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchStage(btn.dataset.stage));
    });

    $$('[data-goto]').forEach(btn => {
      btn.addEventListener('click', () => switchStage(btn.dataset.goto));
    });

    $('#btn-reset-all').addEventListener('click', () => {
      if (!confirm('Reset all saved predictions, worksheet answers, and custom table data?')) return;
      stopSimulator();
      localStorage.removeItem(STORAGE_KEY);
      state = createDefaultState();
      renderDoNow();
      renderRevealedTemps();
      renderWorksheet();
      renderDataTable();
      renderChart();
      updateSimulatorUI(2);
      renderExitQuestions();
      updatePredictionReview();
      updateSummaryReport();
      $('#student-name').value = '';
      $('#student-period').value = '';
      $('#cer-claim').value = '';
      $('#cer-evidence').value = '';
      $('#cer-reasoning').value = '';
      $('#exit-reflection').value = '';
      $('#guess-silver').value = '';
      $('#guess-black').value = '';
      $('#silver-read-feedback').className = 'q-feedback';
      $('#black-read-feedback').className = 'q-feedback';
      $$('[data-conf]').forEach(b => b.classList.remove('is-selected'));
      switchStage('donow');
      showToast('Lab progress reset!');
    });

    initDoNow();
    initLesson();
    initWorksheet();
    initPlot();
    initExit();

    const hashStage = window.location.hash.replace('#', '');
    switchStage(STAGES.includes(hashStage) ? hashStage : state.activeStage, false);
    updateProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
