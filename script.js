const music = document.getElementById('music');
const musicToggle = document.getElementById('music-toggle');
const volumeDown = document.getElementById('volume-down');
const volumeUp = document.getElementById('volume-up');
let soundReady = false;

let musicVolume = 35;
music.volume = musicVolume / 100;

volumeDown.addEventListener('click', function () {
  musicVolume -= 10;
  if (musicVolume < 0) musicVolume = 0;
  music.volume = musicVolume / 100;
});

volumeUp.addEventListener('click', function () {
  musicVolume += 10;
  if (musicVolume > 100) musicVolume = 100;
  music.volume = musicVolume / 100;
});

let musicDecided = false;
function startMusicOnInteraction(event) {
  if (musicDecided || event.target === musicToggle || !music.paused) return;
  musicDecided = true;
  music.play();
}
document.addEventListener('click', startMusicOnInteraction);
document.addEventListener('keydown', startMusicOnInteraction);

musicToggle.addEventListener('click', function () {
  musicDecided = true;
  if (music.paused) {
    music.play();
  } else {
    music.pause();
  }
});

music.addEventListener('play', function () {
  soundReady = true;
  musicDecided = true;
  musicToggle.setAttribute('aria-pressed', 'true');
});

music.addEventListener('pause', function () {
  musicToggle.setAttribute('aria-pressed', 'false');
});

const feedIntro = document.getElementById('feed-intro');
const feedClips = document.getElementById('feed-clips');
const feedBadge = document.getElementById('feed-badge');
const alertCounts = [1, 4, 12, 27];

function moveScene(scene, bounds) {
  let offset = -bounds.top;
  const maxOffset = bounds.height - scene.getBoundingClientRect().height;
  if (offset > maxOffset) offset = maxOffset;
  if (offset < 0) offset = 0;
  scene.style.top = offset + 'px';
}

function scrollFeed() {
  const bounds = feedIntro.getBoundingClientRect();
  moveScene(feedScene, bounds);
  if (distance <= 0) return;
  let progress = -bounds.top / distance;
  if (progress < 0) progress = 0;
  if (progress > 1) progress = 1;
  const position = progress * (alertCounts.length - 1);
  const cardOffset = (-100 * position) + '%';
  if (feedClips.style.top !== cardOffset) feedClips.style.top = cardOffset;
  const alerts = String(alertCounts[Math.floor(position + .5)]);
  if (feedBadge.textContent !== alerts) feedBadge.textContent = alerts;

window.addEventListener('scroll', scrollFeed);
window.addEventListener('resize', scrollFeed);
scrollFeed();

function drawSalmonMap() {
  const map = document.getElementById('salmon-map').getContext('2d');
  const outlines = [
    [[27,59],[51,38],[93,27],[125,41],[149,35],[180,46],[197,61],[228,56],[216,78],[188,87],[168,112],[149,122],[155,138],[136,134],[121,116],[98,104],[74,81],[55,75]],
    [[161,132],[185,126],[215,142],[245,149],[254,162],[238,184],[227,200],[212,229],[203,242],[190,218],[186,190],[177,167]],
    [[218,29],[248,17],[277,22],[265,46],[247,59],[227,46]],
    [[292,70],[312,52],[321,33],[342,29],[349,40],[370,36],[398,47],[431,39],[465,39],[513,31],[561,48],[596,43],[620,54],[604,70],[570,74],[550,96],[528,109],[505,106],[494,125],[481,144],[465,120],[446,111],[430,135],[417,121],[404,101],[380,113],[363,94],[337,93],[319,102],[310,88],[292,84]],
    [[302,106],[327,98],[354,107],[374,121],[393,128],[376,151],[371,176],[351,196],[340,188],[324,159],[305,151],[292,130]],
    [[500,142],[519,151],[544,153],[566,161],[545,165],[524,158]],
    [[511,185],[533,169],[553,177],[571,172],[588,189],[587,206],[572,220],[545,207],[527,212],[510,202]]
  ];
  map.fillStyle = '#afc7a4';
  map.strokeStyle = '#6a8772';
  map.lineWidth = 2;
  for (let shape = 0; shape < outlines.length; shape++) {
    const outline = outlines[shape];
    map.beginPath();
    map.moveTo(outline[0][0], outline[0][1]);
    for (let i = 1; i < outline.length; i++) {
      map.lineTo(outline[i][0], outline[i][1]);
    }
    map.closePath();
    map.fill();
    map.stroke();
  }
}

drawSalmonMap();

const salmonIntro = document.getElementById('salmon-intro');
const salmonScene = document.getElementById('salmon-scene');
const salmonLabels = document.getElementById('salmon-labels');
const pickSalmon = document.getElementById('pick-salmon');
const salmonCue = document.getElementById('salmon-cue');
const salmonDescription = document.getElementById('salmon-description');
const fishNotes = [
  ['Wild-caught', 15, 12, -8],
  ['Best cut for sushi?', 57, 17, 7],
  ['Look for firm flesh', 8, 29, 4],
  ['5 things to check before buying salmon', 51, 30, -8],
  ['Recommended for you', 6, 45, -7],
  ['Do I need a different knife?', 56, 49, 8],
  ['SAVE THIS', 28, 23, 5],
  ['Is this the right one?', 26, 43, -8],
  ['Someone in the comments said to get tuna.', 47, 63, 6],
  ['Wait, which one was it?', 19, 71, -5],
  ['You might also like…', 30, 56, 7],
  ['One more video', 50, 39, 4]
];
let salmonPicked = false;
let fishNotesShown = 0;

function revealFishNotes() {
  const bounds = salmonIntro.getBoundingClientRect();
  moveScene(salmonScene, bounds);
  if (salmonPicked) return;
  const introTop = bounds.top;
  if (introTop <= .65 * window.innerHeight) {
    salmonDescription.className = 'salmon-description visible';
  }
  const progress = (.25 * window.innerHeight - introTop) / (.93 * window.innerHeight);
  const count = Math.floor(progress * fishNotes.length);
  while (fishNotesShown < count && fishNotesShown < fishNotes.length) {
    const note = fishNotes[fishNotesShown];
    salmonLabels.innerHTML += '<span class="word salmon-note" style="left:' + note[1]
      + '%;top:' + note[2] + '%;transform:rotate(' + note[3] + 'deg)">' + note[0] + '</span>';
    fishNotesShown++;
    if (fishNotesShown === fishNotes.length) {
      salmonCue.textContent = 'Wait, all that just to pick a piece of salmon?';
    }
  }
}

window.addEventListener('scroll', revealFishNotes);
window.addEventListener('resize', revealFishNotes);

pickSalmon.addEventListener('click', function () {
  salmonPicked = true;
  salmonLabels.innerHTML = '';
  salmonCue.textContent = 'Let’s make sushi!';
  dayScenes[0].style.display = 'block';
});

const canvas = document.getElementById('sushi');
const ctx = canvas.getContext('2d');
const board = document.getElementById('board');
const wordLayer = document.getElementById('word-layer');
const kitchen = document.getElementById('kitchen');
const restart = document.getElementById('restart');
const ending = document.getElementById('ending');
const dayScenes = [
  document.getElementById('day-1'),
  document.getElementById('day-2'),
  document.getElementById('day-3')
];
const kitchenSlots = [
  document.getElementById('kitchen-1'),
  document.getElementById('kitchen-2'),
  document.getElementById('kitchen-3')
];
const menus = [
  ['Tamago', 'Cucumber', 'Salmon'],
  ['Crumpled paper', 'Blank chat bubble', 'Phone'],
  ['LOL', 'BRB', 'IDK', 'FR', 'NO CAP', 'HEY']
];

const sauceMenus = [
  ['Mayonnaise', 'Ketchup', 'Mustard'],
  ['Notification bell', 'Like heart', 'Signal waves'],
  ['SEND', 'REPLY', 'SEEN']
];
const baseWords = ['NEW', 'PING', 'UNREAD'];

function rectangle(x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

function circle(x, y, radius, color) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function grain(x, y, halfLength, radius, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  rectangle(-halfLength, -radius, halfLength * 2, radius * 2, color);
  circle(-halfLength, 0, radius, color);
  circle(halfLength, 0, radius, color);
  ctx.restore();
}

function slat(x, top, bottom, width) {
  const radius = width / 2;
  rectangle(x, top, width, bottom - top, '#ae6661');
  circle(x + radius, top, radius, '#ae6661');
  circle(x + radius, bottom, radius, '#ae6661');
  rectangle(x + 1, top, width - 2, bottom - top, '#ffd5ca');
  circle(x + radius, top, radius - 1, '#ffd5ca');
  circle(x + radius, bottom, radius - 1, '#ffd5ca');
  rectangle(x + 3, top, 3, bottom - top, '#fff3dc');
}

const progressBar = document.getElementById('roll-progress');
const progressFill = document.getElementById('roll-fill');
const basePalette = document.getElementById('base-palette');
const baseChoice = document.getElementById('base-choice');
const baseLabels = ['Rice', 'Envelope', 'Notifications'];
const baseIcons = ['RiceBowl', 'mail', 'wordCard'];
const sauceIcons = [
  ['mayo', 'redSauce', 'mustard'],
  ['tinyBell', 'like', 'wifiMark'],
  ['wordCard', 'wordCard', 'wordCard']
];
const fillingIcons = [
  ['eggSlice', 'cucumber', 'salmonPiece'],
  ['scrap', 'pinkBubble', 'phone'],
  ['wordCard', 'wordCard', 'wordCard', 'wordCard', 'wordCard', 'wordCard']
];

function showSticker(button, name, icon, wordLabel) {
  button.setAttribute('aria-label', name);
  button.setAttribute('title', name);
  button.innerHTML = '<img src="images/' + icon + '.png" alt="">';
  if (wordLabel) {
    button.innerHTML += '<span class="sticker-word" aria-hidden="true">' + wordLabel + '</span>';
  }
}

baseChoice.addEventListener('click', function () {
  soundReady = true;
});

const hint = document.getElementById('hint');
const action = document.getElementById('action');
const sauces = document.getElementById('sauces');
const ingredients = document.getElementById('ingredients');
const sauceButtons = [
  document.getElementById('mayo'),
  document.getElementById('ketchup'),
  document.getElementById('mustard')
];
const sauceColors = ['#f4e2a6', '#bc4434', '#d49c24'];
const rollButton = document.getElementById('roll-small');
const buttons = [
  document.getElementById('tamago'),
  document.getElementById('cucumber'),
  document.getElementById('salmon'),
  document.getElementById('extra-1'),
  document.getElementById('extra-2'),
  document.getElementById('extra-3')
];
const colors = ['#ebbf4c', '#75a563', '#ec8c73'];

let day = 0;
let eaten = false;
let stage = 0;
let rice = [];
let sauceMarks = [];
let fillings = [];
let selected = 0;
let startWidth = 0;
let rollDistance = 0;
let roll = 0;
let rollingWithButton = false;
let cutX = 449;
let cutProgress = 0;
const piecesEaten = [false, false];
const sliceGap = 66;

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  wordLayer.innerHTML = '';
  if (eaten) {
    drawEmptyPlate();
    return;
  }
  rectangle(0, 0, 920, 392, '#eab354');
  for (let x = 8; x < 920; x += 14) {
    slat(x, 29, 363, 13);
  }

  if (stage === 4) {
    drawRollPiece(222, 676);
    return;
  }
  if (stage === 5) {
    const shift = sliceGap * cutProgress;
    if (!piecesEaten[0]) drawRollPiece(222 - shift, cutX - shift);
    if (!piecesEaten[1]) drawRollPiece(cutX + shift, 676 + shift);
    return;
  }

  rectangle(130, 56, 660, 280, '#344036');
  if (day < 2) {
    for (let i = 0; i < rice.length; i++) {
      const x = rice[i][0];
      const y = rice[i][1];
      if (day === 0) {
        for (let j = 0; j < 5; j++) {
          const grainX = x + (j % 3 - 1) * 7;
          const grainY = y + (j - 2) * 4;
          grain(grainX, grainY, 3, 3, j * .7, '#fff7dc');
        }
      } else {
        drawEnvelope(x, y);
      }
    }

    for (let i = 0; i < sauceMarks.length; i++) {
      const mark = sauceMarks[i];
      if (day === 0) {
        grain(mark[0], mark[1], 8, 5, .45, sauceColors[mark[2]]);
      } else {
        drawTransmission(mark[0], mark[1], mark[2]);
      }
    }
  }
  for (let i = 0; i < fillings.length; i++) {
    const item = fillings[i];
    if (day === 0) {
      grain(item[0], item[1], 15, 8, -.25, colors[item[2]]);
      grain(item[0] - 2, item[1] - 2, 11, 2, -.25, '#fff0c6');
    } else if (day === 1) {
      drawObjectFilling(item[0], item[1], item[2]);
    }
  }

  if (stage === 3 && roll > 0) {
    drawRollingMat();
  }
  if (day === 2) showPlacedWords();
}

function drawEnvelope(x, y) {
  rectangle(x - 12, y - 8, 24, 16, '#f8e7b6');
  ctx.beginPath();
  ctx.moveTo(x - 11, y - 7);
  ctx.lineTo(x, y + 2);
  ctx.lineTo(x + 11, y - 7);
  ctx.strokeStyle = '#ac745d';
  ctx.stroke();
}

function drawTransmission(x, y, kind) {
  if (kind === 0) {
    const gold = '#cb861c';
    circle(x, y - 2, 7, gold);
    rectangle(x - 7, y - 2, 14, 8, gold);
    rectangle(x - 9, y + 5, 18, 3, gold);
    circle(x, y + 10, 2, gold);
  } else if (kind === 1) {
    const red = '#d34355';
    circle(x - 5, y - 4, 6, red);
    circle(x + 5, y - 4, 6, red);
    ctx.beginPath();
    ctx.moveTo(x - 10, y - 1);
    ctx.lineTo(x + 10, y - 1);
    ctx.lineTo(x, y + 11);
    ctx.fillStyle = red;
    ctx.fill();
  } else {
    ctx.strokeStyle = '#47828a';
    for (let radius = 5; radius <= 13; radius += 4) {
      ctx.beginPath();
      ctx.arc(x, y + 7, radius, Math.PI * 1.2, Math.PI * 1.8);
      ctx.stroke();
    }
    circle(x, y + 7, 2, '#47828a');
  }
}

function drawObjectFilling(x, y, kind) {
  ctx.save();
  ctx.translate(x, y);

  if (kind === 0) {
    ctx.beginPath();
    ctx.moveTo(-22, 1);
    ctx.lineTo(-16, -13);
    ctx.lineTo(-6, -21);
    ctx.lineTo(9, -17);
    ctx.lineTo(20, -10);
    ctx.lineTo(22, 5);
    ctx.lineTo(12, 17);
    ctx.lineTo(-4, 20);
    ctx.lineTo(-16, 12);
    ctx.fillStyle = '#f8e7b6';
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(-16, -13);
    ctx.lineTo(-4, -7);
    ctx.lineTo(3, 4);
    ctx.lineTo(20, -10);
    ctx.moveTo(-16, 12);
    ctx.lineTo(-7, 5);
    ctx.lineTo(-4, -7);
    ctx.lineTo(9, -17);
    ctx.moveTo(3, 4);
    ctx.lineTo(12, 17);
    ctx.moveTo(-7, 5);
    ctx.lineTo(-4, 20);
    ctx.strokeStyle = '#af9475';
    ctx.stroke();
  } else if (kind === 1) {
    ctx.beginPath();
    ctx.moveTo(-10, 7);
    ctx.lineTo(-15, 18);
    ctx.lineTo(1, 8);
    ctx.fillStyle = '#eec9dc';
    ctx.fill();
    grain(0, 0, 13, 11, 0, '#eec9dc');
  } else {
    ctx.rotate(-.2);
    rectangle(-15, -24, 30, 48, '#241f2b');
    rectangle(-12, -18, 24, 35, '#a9cad0');
    rectangle(-4, -21, 8, 1, '#fff5df');
    rectangle(-5, 20, 10, 1, '#fff5df');
  }

  ctx.restore();
}

function word(text, x, y) {
  return '<span class="word" style="left:' + x + '%;top:' + y + '%">' + text + '</span>';
}

function showPlacedWords() {
  wordLayer.innerHTML = placedWords(rice, baseWords, true)
    + placedWords(sauceMarks, sauceMenus[2], false)
    + placedWords(fillings, menus[2], false);
}

function placedWords(marks, labels, cycle) {
  let words = '';
  const edge = 790 - roll * 660;
  for (let i = 0; i < marks.length; i++) {
    const item = marks[i];
    if (stage !== 3 || item[0] + 45 < edge) {
      let label = item[2];
      if (cycle) label = i % labels.length;
      words += word(labels[label], item[0] * 100 / 920 - 3, item[1] * 100 / 392 - 2);
    }
  }
  return words;
}

function drawEmptyPlate() {
  rectangle(0, 0, 920, 392, '#eab354');
  grain(460, 196, 170, 106, 0, '#a76d54');
  grain(460, 188, 170, 106, 0, '#fff0d5');
  grain(460, 188, 156, 91, 0, '#e9caab');
  grain(460, 185, 153, 85, 0, '#fff5df');
  grain(371, 221, 4, 3, -.5, '#dac29a');
  grain(370, 220, 4, 2, -.5, '#fffdf1');
  grain(485, 164, 4, 3, .65, '#dac29a');
  grain(484, 163, 4, 2, .65, '#fffdf1');
  grain(543, 222, 4, 3, -.25, '#dac29a');
  grain(542, 221, 4, 2, -.25, '#fffdf1');
}

const finishedSound = document.getElementById('finished-sound');

function eatLunch() {
  if (eaten) return;
  eaten = true;
  finishedSound.currentTime = 0;
  finishedSound.play();
  draw();
  hint.innerHTML = '';
  if (day < 2) {
    action.style.display = 'none';
    hint.innerHTML = 'Scroll down for the next day.';
    dayScenes[day + 1].style.display = 'block';
    return;
  }

  action.style.display = 'none';
  const labels = [];
  const rowLengths = [6, 9, 10, 10, 10, 9, 6];
  for (let row = 0; row < rowLengths.length; row++) {
    const count = rowLengths[row];
    for (let column = 0; column < count; column++) {
      const x = 47.5 + (column - (count - 1) / 2) * 5.4 + (Math.random() - .5) * 5.6;
      const y = 28 + row * 5.5 + (Math.random() - .5) * 8;
      const angle = (Math.random() - .5) * 48;
      labels.push('<span class="word plate-hey" style="left:' + x + '%;top:' + y
        + '%;transform:rotate(' + angle + 'deg)">HEY</span>');
    }
  }

  const total = labels.length;
  let remaining = total;
  let begin;
  let words = '';
  function animateEnding(timestamp) {
    if (begin === undefined) begin = timestamp;
    const elapsed = timestamp - begin;
    if (elapsed >= 950) {
      const target = 1 + Math.floor((elapsed - 950) / 36);
      while (remaining > 0 && total - remaining < target) {
        const next = Math.floor(Math.random() * remaining);
        words += labels[next];
        remaining--;
        labels[next] = labels[remaining];
      }
      wordLayer.innerHTML = words;
    }
    if (remaining > 0) {
      requestAnimationFrame(animateEnding);
    } else {
      hint.innerHTML = 'Scroll down ↓';
      ending.style.display = 'flex';
    }
  }
  requestAnimationFrame(animateEnding);
}

function drawRollingMat() {
  const edge = 790 - roll * 660;
  rectangle(edge, 52, 790 - edge, 288, '#ae6661');
  for (let x = 776; x >= edge; x -= 14) {
    slat(x, 57, 335, 13);
  }
  grain(edge, 196, 140, 17, Math.PI / 2, '#a75451');
  grain(edge - 3, 196, 140, 11, Math.PI / 2, '#ffd5ca');
}

function roundedBox(x, y, width, height, radius, color) {
  rectangle(x + radius, y, width - radius * 2, height, color);
  rectangle(x, y + radius, width, height - radius * 2, color);
  circle(x + radius, y + radius, radius, color);
  circle(x + width - radius, y + radius, radius, color);
  circle(x + radius, y + height - radius, radius, color);
  circle(x + width - radius, y + height - radius, radius, color);
}

function drawRollPiece(left, right) {
  const width = right - left;
  roundedBox(left - 56, 137, width + 112, 120, 24, '#ab734e');
  roundedBox(left - 59, 131, width + 118, 120, 24, '#26382d');
  roundedBox(left - 30, 147, width + 28, 10, 5, '#54705a');
  roundedBox(right - 53, 131, 112, 120, 24, '#344036');
  if (rice.length > 0) {
    const baseColors = ['#fff7dc', '#f8e7b6', '#eec9dc'];
    roundedBox(right - 43, 142, 92, 98, 20, baseColors[day]);
  }
}

function setStage(next) {
  stage = next;
  basePalette.style.display = 'none';
  sauces.style.display = 'none';
  ingredients.style.display = 'none';
  action.style.display = 'none';
  rollButton.style.display = 'none';
  if (stage < 3) {
    action.innerHTML = 'Done';
    action.style.display = 'inline-block';
  }
  progressBar.style.display = 'none';
  if (stage === 0) {
    basePalette.style.display = 'block';
    showSticker(baseChoice, day === 2 ? 'Mystery base' : baseLabels[day], baseIcons[day], day === 2 ? '?' : '');
    if (day === 0) {
      hint.innerHTML = 'How about some rice?';
    } else if (day === 1) {
      hint.innerHTML = 'Wait, are those envelopes?!';
    } else {
      hint.innerHTML = 'Uh… what is that?';
    }
  } else if (stage === 1) {
    sauces.style.display = 'block';
    chooseOption(sauceButtons, 0);
    for (let i = 0; i < sauceButtons.length; i++) {
      let label = sauceMenus[day][i];
      if (day === 2) label = 'Mystery topping ' + (i + 1);
      showSticker(sauceButtons[i], label, sauceIcons[day][i], day === 2 ? '?' : '');
    }
    if (day === 0) {
      hint.innerHTML = 'How about some sauce?';
    } else if (day === 1) {
      hint.innerHTML = 'Wait, what goes on this?';
    } else {
      hint.innerHTML = 'Hold on… what am I even adding?!';
    }
  } else if (stage === 2) {
    ingredients.style.display = 'block';
    chooseOption(buttons, 0);
    for (let i = 0; i < buttons.length; i++) {
      if (i < menus[day].length) {
        let label = menus[day][i];
        if (day === 2) label = 'Mystery filling ' + (i + 1);
        showSticker(buttons[i], label, fillingIcons[day][i], day === 2 ? '?' : '');
        buttons[i].style.display = 'inline-block';
      } else {
        buttons[i].style.display = 'none';
      }
    }
    if (day === 0) {
      hint.innerHTML = 'How about some fillings?';
    } else if (day === 1) {
      hint.innerHTML = 'Is that a phone?!';
    } else {
      hint.innerHTML = 'Why are there words in my lunch?!';
    }
  } else if (stage === 3) {
    setRollStartWidth(window.innerWidth);
    hint.innerHTML = 'Narrow the window or tap Roll the sushi.';
    progressBar.style.display = 'block';
    progressFill.style.width = '0%';
    progressBar.setAttribute('aria-valuenow', '0');
    rollButton.style.display = 'inline-block';
  } else if (stage === 4) {
    hint.innerHTML = 'Tap the middle of the roll to slice it.';
  } else {
    hint.innerHTML = 'Tap both pieces to eat your lunch.';
  }
  draw();
}

const rollSound = document.getElementById('roll-sound');

function updateRoll(progress) {
  if (soundReady && progress > roll && (rollSound.paused || rollSound.ended)) {
    rollSound.currentTime = 0;
    rollSound.play();
  }
  if (progress >= 1) {
    roll = 1;
    rollingWithButton = false;
    setStage(4);
    return;
  }
  roll = progress;
  const percent = roll * 100;
  progressFill.style.width = percent + '%';
  progressBar.setAttribute('aria-valuenow', percent - percent % 1);
  draw();
}

function setRollStartWidth(width) {
  startWidth = width;
  rollDistance = width * .3;
  let maxDistance = 270;
  if (day > 0) maxDistance = 120;
  if (rollDistance > maxDistance) rollDistance = maxDistance;
}

window.onresize = function () {
  if (stage !== 3 || rollingWithButton) return;
  const width = window.innerWidth;
  if (width > startWidth) setRollStartWidth(width);
  let progress = (startWidth - width) / rollDistance;
  if (progress < 0) progress = 0;
  updateRoll(progress);
};

rollButton.addEventListener('click', function () {
  if (stage !== 3 || rollingWithButton) return;
  soundReady = true;
  rollingWithButton = true;
  rollButton.style.display = 'none';
  function animate() {
    updateRoll(roll + .04);
    if (stage === 3) requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
});

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  const x = (event.clientX - rect.left) * canvas.width / rect.width;
  const y = (event.clientY - rect.top) * canvas.height / rect.height;
  return [x, y];
}

const placementSounds = [
  document.getElementById('rice-sound'),
  document.getElementById('sauce-sound'),
  document.getElementById('filling-sound')
];

function spread(event, moving) {
  const point = canvasPoint(event);
  const x = point[0];
  const y = point[1];
  if (x < 155 || x > 765 || y < 71 || y > 321) return;

  let marks = rice;
  let spacing = 12;
  if (stage === 1) {
    marks = sauceMarks;
    spacing = 7;
  } else if (stage === 2) {
    marks = fillings;
    spacing = 22;
  }

  if (moving && marks.length > 0) {
    const last = marks[marks.length - 1];
    const dx = x - last[0];
    const dy = y - last[1];
    if (last[2] === selected && dx * dx + dy * dy < spacing * spacing) return;
  }

  marks.push([x, y, selected]);
  if (soundReady) {
    const sound = placementSounds[stage];
    sound.currentTime = 0;
    sound.play();
  }
  draw();
}

function chooseOption(options, index) {
  selected = index;
  for (let i = 0; i < options.length; i++) {
    options[i].className = 'sticker-choice';
    options[i].setAttribute('aria-pressed', 'false');
  }
  options[index].className = 'sticker-choice chosen';
  options[index].setAttribute('aria-pressed', 'true');
}

for (let i = 0; i < sauceButtons.length; i++) {
  sauceButtons[i].addEventListener('click', function () {
    chooseOption(sauceButtons, i);
  });
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener('click', function () {
    chooseOption(buttons, i);
  });
}

function slice(point) {
  if (point[0] < 305 || point[0] > 593 || point[1] < 131 || point[1] > 255) return;
  cutX = point[0];
  setStage(5);

  function animateCut() {
    cutProgress += .05;
    if (cutProgress >= 1) {
      cutProgress = 1;
    } else {
      requestAnimationFrame(animateCut);
    }
    draw();
  }

  requestAnimationFrame(animateCut);
}

board.addEventListener('mousemove', function (event) {
  if (stage < 3) spread(event, true);
});

board.addEventListener('click', function (event) {
  soundReady = true;
  if (stage < 3) spread(event, false);
  else if (stage === 4) slice(canvasPoint(event));
  else if (stage === 5 && cutProgress === 1 && !eaten) {
    const point = canvasPoint(event);
    if (point[1] < 131 || point[1] > 257) return;
    const x = point[0];
    if (x >= 222 - sliceGap - 59 && x <= cutX - sliceGap + 59 && !piecesEaten[0]) {
      piecesEaten[0] = true;
    } else if (x >= cutX + sliceGap - 59 && x <= 676 + sliceGap + 59 && !piecesEaten[1]) {
      piecesEaten[1] = true;
    } else {
      return;
    }

    if (piecesEaten[0] && piecesEaten[1]) {
      eatLunch();
    } else {
      hint.innerHTML = 'One more bite!';
      draw();
    }
  }
});

action.addEventListener('click', function () {
  soundReady = true;
  if (stage < 3) setStage(stage + 1);
});

window.addEventListener('scroll', function () {
  if (!eaten || day >= 2) return;

  const nextScene = dayScenes[day + 1].getBoundingClientRect();
  if (nextScene.top > window.innerHeight * .7) return;

  const previousSlot = kitchenSlots[day];
  previousSlot.style.minHeight = kitchen.getBoundingClientRect().height + 'px';
  day++;
  kitchenSlots[day].appendChild(kitchen);
  previousSlot.innerHTML = '<p class="completed-note">Lunch finished.</p>';
  start();
});

restart.addEventListener('click', function () {
  salmonPicked = false;
  fishNotesShown = 0;
  salmonLabels.innerHTML = '';
  salmonDescription.className = 'salmon-description';
  salmonCue.textContent = 'Scroll to find out ↓';
  dayScenes[0].style.display = 'none';
  kitchenSlots[0].innerHTML = '';
  kitchenSlots[0].appendChild(kitchen);
  for (let i = 0; i < kitchenSlots.length; i++) {
    kitchenSlots[i].style.minHeight = '0';
    if (i > 0) {
      kitchenSlots[i].innerHTML = '';
      dayScenes[i].style.display = 'none';
    }
  }
  day = 0;
  start();
});

function start() {
  eaten = false;
  ending.style.display = 'none';
  rice = [];
  sauceMarks = [];
  fillings = [];
  selected = 0;
  roll = 0;
  rollingWithButton = false;
  cutProgress = 0;
  piecesEaten[0] = false;
  piecesEaten[1] = false;
  setStage(0);
}

start();
