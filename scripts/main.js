const textDiv = document.getElementById('textDiv');
const feedbackSpan = document.getElementById('feedback');
const textInput = document.getElementById('textInput');
const translator = document.getElementById('translator');
const aniSwitch = document.getElementById('aniSwitch');

let text = '';
let index = 0;
let contin = true;
let goal = 5;
let setted = false;
let mode = '';
let txtIndex = 0;
let vocabIndex = 0;
let deadKey = false;
let score = {
    right: 0,
    wrong: 0,
    trys: 0,
    done: 0,
    time: 0, // ms
    errors: [],
};
let lists = {
    en: enList,
    de: deList
}
let words = [];
let mayReload = true;
let bgColors = ['red', 'orange'];

const keys = ['Home', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Clear', 'End', 'PageDown', 'Insert', 'Delete', 'Shift', 'Control', 'Tab', 'Backspace', 'Enter', 'ContextMenu', 'AltGraph', 'Escape', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'Pause', 'PageUp', 'CapsLock', 'Entf', 'Alt', 'Dead'];
const speacialLetters = ['é', 'è', 'á', 'à', 'ó', 'ò', 'ú', 'ù', 'í', 'ì'];
let groups = {
    "Einzelne Wörter": words,
    "Einzelne Wörter aus ganzen Sätzen": 'Texte,schreiben,ist,sehr,einfach,wenn,man,weiß,was,man,tut,Infomatiker,zu,sein,macht,Spaß,aber,fehler,in,Texten,sind,oft,sehr,nervig'.split(','),
    "Ganze Sätze": 'Einen Text zu schreiben ist sehr einfach.,Die korrekte Schreibweise eines Satzes ist wichtig.,Etwas zu Programmieren ist sehr interissant.,Jedes Programm sollte von mehreren Personen geprüft werden.,Man sollte nie einen Link in einer E-ail anklicken.,Wer das schreibt ist doof.,Viele Sätze aus dem Deutschen Wörterbuch sind echt schwierig und lang zu schreiben,Aber wenn man sich beeilt dann kann das was werden.,Rindfleischetikitirungsaufgabenübertragungsgesetz.,Donaudampfschifffahrgesellschaft,Ein Satz muss bestimmten Regeln folgen um Grammatikalisch korrekt zu sein.,Am Ende eines Satzes kommt in der regel ein Punkt oder ! oder ?.,Ein Zitat schreibt man immer in "Anführungszeichen".,Schnelles schreiben ist nicht alles was zählt.,Damit das Schreiben nicht langweilig wird sollte man viele verschiedene Dinge schreiben.,"Monoton" bedeutet das etwas Eintönig oder Langweilig ist.'.split(','),
    "Zufällige Zeichen": 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890.-,'.split(''),
    "Text abschreiben": "",
    "Vokabeln abschreiben": "",
};
let possible = [];
const engGroupNames = {
    "Einzelne Wörter": "Words",
    "Einzelne Wörter aus ganzen Sätzen": "Words from whole sentences",
    "Ganze Sätze": "Whole sentences",
    "Zufällige Zeichen": "Random letters",
    "Text abschreiben": "Rewrite Text",
    "Vokabeln abschreiben": "Rewrite vocables",
}

window.onload = () => {
    if (localStorage.getItem('typer-text')) {
        textInput.value = localStorage.getItem('typer-text');
    }
    setTimeout(() => {
        mayReload = true;
    },500);
}

function importTranslation() {
    toast('importing translation data!','Typer-Translator');
    if (location.search === '?eng') {
        const translateBlock = document.createElement('script');
        translateBlock.src = 'languagePack/eng.js';
        document.body.appendChild(translateBlock);
        console.log('Your are now in the English version of Typer');

        translator.value = 'eng';
        mayReload = false;

        words = lists.en;

        setTimeout(() => {
            mayReload = true;
        }, 2000);

        setTimeout(() => {
            if (enList) {
                found = true;
                words = enList;
                console.log('Found');
            } else {
                console.log('not found');
            }
            groups["Words"] = words;
        }, 500);
    } else if (location.search === '?ger' || location.search === '') {
        words = lists.de;

        groups["Einzelne Wörter"] = words;
    }
}

function setUp() {
    score = {
        right: 0,
        wrong: 0,
        trys: 0,
        done: 0,
        time: 0,
        errors: [],
    };
    setted = true;
    contin = true;

    mode = document.querySelector('select') ? document.querySelector('select').value : mode;
    goal = document.getElementById('goaler') ? Number(document.getElementById('goaler').value) : goal;

    if (mode === 'Text abschreiben' || mode === engGroupNames['Text abschreiben']) {
        possible = document.getElementById('textInput').value.split(/[\.,\n ]/);
        localStorage.setItem('typer-text', document.getElementById('textInput').value);
        txtIndex = 0;
        goal = possible.length;
    } else if (mode === 'Vokabeln abschreiben' || mode === engGroupNames['Vokabeln abschreiben']) {
        possible = document.getElementById('textInput').value.split(';');
        localStorage.setItem('typer-text', document.getElementById('textInput').value);
        txtIndex = 0;
        goal = Number(document.getElementById('goaler').value);
    } else {
        possible = groups[mode];
    }

    feedbackSpan.innerHTML = '';
    textDiv.innerHTML = '';

    load();
    document.querySelector('div.start').style.display =  'none';
}

function freeStyle() {
    score = {
        right: 0,
        wrong: 0,
        trys: 0,
        done: 0,
        time: 0,
        errors: [],
    };
    setted = true;
    mode = document.querySelector('select') ? document.querySelector('select').value : mode;
    goal = NaN;
    toast('Use the "tab"-key to stop and see the results!','Pro-Tipp');
    if (mode === 'Text abschreiben' || mode === engGroupNames['Text abschreiben']) {
        possible = groups["Einzelne Wörter"];
        if (location.search === '?eng') {
            possible = engGroupNames['Einzelne Wörter'];
        }
    } else {
        possible = groups[mode];
    }

    load();
    document.querySelector('div.start').remove();
}

function load() {
    index = 0;
    if (mode === 'Zufällige Zeichen' || mode === engGroupNames['Zufällige Zeichen']) {
        text = possible = getSymbols();
    } else if (mode === 'Text abschreiben' || mode === engGroupNames['Text abschreiben']) {
        text = possible[txtIndex];
        txtIndex++;
    } else if (mode === "Vokabeln abschreiben" || mode === engGroupNames["Vokabeln abschreiben"]) {
        text = possible[random(0, possible.length - 1)];
    } else {
        text = possible[random(0, possible.length - 1)];
    }
    draw();
}

function getSymbols() {
    const text = 'abcdefghijklmnopqrstuvwxyzäöüABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ'.split('');
    const länge = random(5, 15);
    let result = '';
    for (let l = 0; l <= länge; l++) {
        result += text[random(0, text.length - 1)];
    }
    return result;
}

document.addEventListener('keydown', function (e) {
    if (setted === true) {
        if (score.done === 0 && keys.includes(e.key) === false) {
            count();
        }
        if (e.key === text.split('')[index] || speacialLetters.includes(text.split('')[index]) && deadKey === true) {
            deadKey = false;
            console.log('right');
            console.log(e.key);
            index++;
            draw();
            score.right++;
            score.trys++;
            let ctx = e.code.split('');
            let result = 0;
            ctx = ctx.map(c => {
                let r = c.charCodeAt(0);
                result += r;
            });
            playTone('square',result,0.25);
        } else if (keys.includes(e.key) === false || speacialLetters.includes(text.split('')[index]) && deadKey === true) {
            deadKey = false;
            console.log('wrong');
            console.log(e.key);
            score.wrong++;
            score.errors.push(`"${e.key}" != "${text}"`);
            score.trys++;
            playTone('sawtooth',50,1);
        }
        if (e.key === 'Tab') {
            showEnd();
        } else if (e.key === 'Escape') {
            location.reload();
        } else if (e.key === ' ') {
            e.preventDefault();
        } else if (e.key === 'Dead') {
            deadKey = true;
        }
    }
});

function draw() {
    let done = text.split('').slice(0, index);
    let working = text.split('').slice(index, index + 1);
    let todo = text.split('').slice(index + 1, text.split('').length);

    textDiv.innerHTML = `<span class="done">${done.join('')}</span><mark>${working.join('')}</mark><b>${todo.join('')}</b>`;

    console.log({
        'done': done,
        'working': working,
        'todo': todo
    });

    if (working.length === 0) {
        console.log('Fertig');
        score.done++;
        if (score.done !== goal) {
            load();
        } else {
            showEnd();
        }
    }
}

function random(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function count() {
    if (contin === true) {
        score.time += 50;
        setTimeout(count, 50);
        feedbackSpan.innerText = (score.time / 1000).toFixed(2);
    }
}

function showEnd() {
    contin = false;
    textDiv.innerHTML = '';
    feedbackSpan.innerHTML = `
            <b>
            <label data-lang="time-label">Zeit (s): </label><span>${(score.time / 1000).toFixed(2)}</span>
            <br>
            <label data-lang="right-label">Richtig: </label><span>${score.right}/${score.trys}</span>
            <br>
            <label data-lang="wrong-label">Falsch: </label><span>${score.wrong}/${score.trys}</span>
            <br>
            <label data-lang="reached-label">Erreicht: </label><span>${score.done}/${goal}</span>
            <br>
            <label data-lang="speed-label" data-lang-title="explain-title" title="Zeichen pro Sekunde">ZPS:</label><span>${(score.right / (score.time / 1000)).toFixed(2)}/s</span>
            <br>
            </b>
            <progress style="accent-color: lime;" max="100" value="${(score.right / score.trys) * 100}"></progress>
            <details class="mistakes" data-lang-title="mistakes-details" title="Alle Fehler">
                <summary data-lang="mistakes-summary">Alle Fehler</summary>
                ${score.errors.join('<br><br>')}    
            </details>
            <br>
            <button onclick="again()" data-lang="restart-btn">Nochmal?</button>
            `;
    if (score.errors.length === 0) {
        document.querySelector('details.mistakes').style.display = 'none';
    }
    if (location.search === '?eng') {
        translate();
    }
}

translator.oninput = () => {
    playTone('square',250,1,0.5);
    if (mayReload === true && confirm('Do you wonna reload to another language?')) {
        location.search = translator.value;
    }
}

aniSwitch.oninput = () => {
    localStorage.setItem('noAnimation', aniSwitch.checked === true ? false : true);
    updateAnimationState();
}


async function updateAnimationState() {
    aniSwitch.checked = localStorage.getItem('noAnimation') === 'true' ? false : true;
    console.log('Switch: ' + aniSwitch.checked);

    if (localStorage.getItem('noAnimation') === 'true' && document.styleSheets[0].cssRules[8].name === 'bg') {
        document.styleSheets[0].deleteRule(8);
        let string = bgColors.join(',');
        document.body.style.background = `linear-gradient(0deg, ${string})`;
        console.log('stoped animation');
    } else {
        console.log('play animation');
        if (document.styleSheets[0].cssRules[8].name !== 'bg' && mayReload === true) {
            console.log('reload');
            setTimeout(() => {
                location.reload();
            }, 2000);
        }
    }
}

function again() {
    document.querySelector('div.start').style.display = '';
    textDiv.innerHTML = '';
    feedbackSpan.innerHTML = '';
    setted = false;
    contin = false;
    toast('setting typer up','Ready?');
}

function toast(msg,title = 'von Typer') {
    const t = document.createElement('span');
    t.className = 'toast';
    t.innerHTML = `<b>${title}</b><hr><span>${msg}</span>`;
    document.querySelector('.toast-area').prepend(t);
    setTimeout(() => {
        t.remove();
    },5000);
}

const lr = location.reload;
location.reload = function(...args) {
    if(confirm('Reload?') === true) {
        lr.apply(...args);
    }
    playTone('square',250,1,0.5);
}

if(localStorage.getItem('fast-reloads') && Number(localStorage.getItem('fast-reloads')) >= 3) {
    alert('Emergency-Break-System (ERS) stooped reload loop!');
    location.reload = function() {
        console.trace();
        console.log('ERS - blocked Reload');
    }
    alert('Disabling "location.reload()"!');
    console.warn('Disabling location.reload()');
    window.addEventListener('beforeunload',function (e) {
        console.log(e);
        console.trace();
        playTone('square',250,1,0.5);
        e.preventDefault();
    })
}

let audCTX = null;

function playTone(type = 'sine', frequency = 440, duration = 1, volume = 0.1, filterFreq = 1000) {
    if(!audCTX) {
        audCTX = new AudioContext();
    }
    if(audCTX.state === 'suspended') {
        audCTX.resume();
    }

    let now = audCTX.currentTime;

    const osc = audCTX.createOscillator();
    osc.type = type; // 'sine', 'square', 'sawtooth', 'triangle'
    osc.frequency.setValueAtTime(frequency, audCTX.currentTime);

    const filter = audCTX.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, audCTX.currentTime);

    const gainNode = audCTX.createGain();
    gainNode.gain.setValueAtTime(volume, audCTX.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, audCTX.currentTime + duration);

    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audCTX.destination);

    osc.start(now);
    osc.stop(audCTX.currentTime + duration);

    OscillatorNode.onended = () => {
        OscillatorNode.disconnect();
        gainNode.disconnect();
    }
}

function dev() {
    if(confirm('Do you really wonna activate the DEVELOPER MODE?',false)) {
        alert('The whole fcking code is on GitHub what could I hide?!');
    }
}

if(localStorage.getItem('fast-reloads')){
    localStorage.setItem('fast-reloads',Number(localStorage.getItem('fast-reloads'))+1);
}

setTimeout(() => {
    localStorage.setItem('fast-reloads',0);
},5000);

updateAnimationState();

importTranslation();
