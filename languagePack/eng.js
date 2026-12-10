const directory = {
    "header": "Typing with speed",
    "subheader": "Messure and train your typingspeed!",
    "start-btn": "Start",
    "option-1": "Words",
    "option-2": "Whole sentences",
    "option-3": "Words from whole sentences",
    "option-4": "Random letters",
    "option-5": "Rewrite Text",
    "option-6": "Rewrite vocables",
    "goaler": "Amount",
    "back-btn": "back",
    "many_words": "list/many_words_en.js",
    "page_title": "typer - ENG",
    "time-label": "Time (s): ",
    "right-label": "Right: ",
    "wrong-label": "Wrong: ",
    "reached-label": "Reached: ",
    "speed-label": "SPS: ",
    "explain-title": "Symbols per second",
    "mistakes-details": "All Mistakes",
    "mistakes-summary": "All Mistakes",
    "restart-btn": "Again?",
    "textInput": "Write text or Vocabular splitted by ;",
    "aniLabel": "Play background-animation",
    "settings": "Settings",
    "favicon": "favicons/favicon_en.png"
};

function $$(query) {
    return document.querySelectorAll(query);
}

function translate() {
    toast('translating stared!','Typer - Translater')
    document.body.style.background = 'linear-gradient(var(--gradient-angle), blue, cyan)';
    toast('loading Colors!','Typer - Translater')
    bgColors = ['blue','cyan'];
    toast('loading translations!','Typer - Translater');

    $$('*[data-lang]').forEach(node => {
        node.innerText = directory[node.dataset.lang];
    });

    $$('*[data-lang-title]').forEach(node => {
        node.title = directory[node.dataset.langTitle];
    });

    $$('*[data-lang-placeholder]').forEach(node => {
        node.placeholder = directory[node.dataset.langPlaceholder];
    });

    $$('*[data-lang-src]').forEach(node => {
        if(node.tagName === 'SCRIPT') {
            const block = document.createElement('script');
            block.src = directory[node.dataset.langSrc];
            node.remove();
            document.body.appendChild(block);
        } else {
            console.log(node);
            if(node) {
                node.src = directory[node.dataset.langSrc];
            } else {
                const block = document.createElement('img');
                block.src = directory[node.dataset.langSrc];
                block.className = 'logo';
                document.body.querySelector('.head').prepend(block);
            }
        }
    });

    $$('*[data-lang-href]').forEach(node => {
        node.href = directory[node.dataset.langHref];
    });

    updateGroups();
}

function updateGroups() {
    toast('loading Words!','Typer - Translater');
    for(g in groups) {
        delete groups[g];
    }
    let nGroup = {
        "Words": words,
        "Words from whole sentences": 'To write a Text or an Poem can be difficult if you don\'t know what do you wonna write and if you don\'t write interessting stuff fewer people will read your text'.split(' '),
        "Whole sentences": 'Let\'s write this sentence.,You can\'t imagin how easy the english grammar is.,The German language can be diffucult.,Is anyone even listining to radio anymore?,May I go on the toilet please?,To write something can be boring.,What\'s that behind your ear?,I\'m trapped in a Word World!,You reached the end. (no you don\'t)'.split(','),
        "Random letters": 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890.-,'.split(''),
        "Rewrite Text": "",
        "Rewrite vocables": "",
    };
    for(n in nGroup) {
        groups[n] = nGroup[n];
    }
    console.log(groups);
}

translate();
updateAnimationState();
toast('translated!','Typer - Translater');
console.log('loaded English');
