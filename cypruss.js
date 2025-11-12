cy.visit("https://hackthefuture.bignited.be/")
//thx https://gist.github.com/cvan/576eb41ab5d382660c14e3831c33c6ea
Cypress.on('window:before:load', (cyWindow) => {
  disableMotion(cyWindow);
});

function disableMotion(win) {
  const injectedStyleEl = win.document.getElementById('__cy_disable_motion__');
  if (injectedStyleEl) {
    return;
  }
  win.document.head.insertAdjacentHTML(
    'beforeend',
    `
    <style id="__cy_disable_motion__">
      /* Disable CSS transitions. */
      *, *::before, *::after { -webkit-transition: none !important; -moz-transition: none !important; -o-transition: none !important; -ms-transition: none !important; transition: none !important; }
      /* Disable CSS animations. */
      *, *::before, *::after { -webkit-animation: none !important; -moz-animation: none !important; -o-animation: none !important; -ms-animation: none !important; animation: none !important; }
    </style>
  `.trim()
  );
}

//start btn
cy.get('p').click();

//char select
cy.url({ timeout: 50000 }).should("include", "/char-select")
cy.get('#female').click();
cy.get('#popup button.btn-primary').click();

//inshalla login
cy.get('#whoami input[type="text"]').type('KillME');
cy.get('#whoami input.ng-pristine').click();
cy.get('#whoami input.ng-untouched').type('69');
cy.get('#whoami select.form-control').select('China');
cy.get('#whoami button.center-button').click();

//crystal shit
cy.url({ timeout: 20000 }).should("include", "/office")
cy.get('#letters').click();
cy.get('#popup span.close').click();
cy.get('#crystal', { timeout: 20000 }).should('be.visible').click();
cy.get('#image-crystal', { timeout: 20000 }).click();

//UBOOT
cy.url({ timeout: 20000 }).should("include", "/docking-bay")
for (let i = 0; i < 5; i++) {
  cy.get(`#randomValue-${i}`).invoke('text').then((val) => {
    let sw = cy.get(`#switch-${i}`)
    sw.click();
    console.log(val);
    if (val.trim() === "0") {
      sw.click()
    }
  })
}
cy.get('#button').click();
cy.get('#submarine').click();

//HELLO HELP I AM UNDER DI WATER
cy.url({ timeout: 20000 }).should("include", "/submarine")
for (let i = 0; i < 10; i++) {
  cy.get('#instruction img').should('be.visible').then(($img) => {
    const src = $img.attr('src');
    if (!src) return; // safety guard

    if (src.includes('images/submarine/up.png')) {
      cy.get('body').type('{uparrow}');
    } else if (src.includes('images/submarine/right.png')) {
      cy.get('body').type('{rightarrow}');
    } else if (src.includes('images/submarine/left.png')) {
      cy.get('body').type('{leftarrow}');
    }
  });
}

//cave thingy
cy.url({ timeout: 20000 }).should("include", "/crash")
cy.get('div.square').dblclick();

//parkour civ ahh looking ahh
let cont = true;
for (let i = 0; i < 4 && cont; i++) {
  let element = cy.get(`#square-${i}`);
  element.trigger("mouseover", { force: true })
  cy.get("#crystal").then((e) => {
    if (e.hasClass("crystal glowing")) {
      element.dblclick({ force: true });
      cont = false;
    }
  });
}

//fuckin iq test looking ass
cy.url({ timeout: 20000 }).should("include", "/cave")
cy.get("#draggable-cubes-container").children().then($letters => {
  const letters = Cypress.$.makeArray($letters)

  cy.get("#word-target").children().then($targets => {
    const targets = Cypress.$.makeArray($targets)

    targets.forEach($target => {
      const targetLetter = $target.getAttribute('data-letter')

      // find the matching draggable
      const index = letters.findIndex(l => l.getAttribute('data-letter') === targetLetter)
      if (index === -1) return

      const el = letters[index]
      letters.splice(index, 1)

      const dataTransfer = new DataTransfer()

      cy.wrap(el).trigger('dragstart', { dataTransfer, force: true })
      cy.wrap($target)
        .trigger('dragenter', { dataTransfer, force: true })
        .trigger('dragover', { dataTransfer, force: true })
        .trigger('drop', { dataTransfer, force: true })
      cy.wrap(el).trigger('dragend', { dataTransfer, force: true })
    })
  })
});

//hold down fuckin thing
cy.get('#crystal').click();
cy.get('button.crystal-outside').click();

cy.get('button.crystal-inside').trigger('mousedown');
cy.get('.loading-bar.color0', { timeout: 10000 }).should($bar => {
  const width = $bar[0].style.width;
  expect(width).to.equal('100%');
});
cy.get('button.crystal-inside').trigger('mouseup');
cy.get('button.crystal-inside').click();

//boss (lobotomy version)
cy.url({ timeout: 20000 }).should("include", "/boss")
cy.get("body").type(" ")
let boss = cy.get(".boss")
let player = cy.get("#character")

const fightBoss = () => {
  cy.get('body').then($body => {
    // Move right and shoot
    for (let i = 0; i < 20; i++) {
      cy.get('body').type('{rightarrow}');
      cy.get('body').type(' ');
    }
    
    for (let i = 0; i < 20; i++) {
      cy.get('body').type('{leftarrow}');
      cy.get('body').type(' ');
    }
    
    if ($body.find('.boss').length > 0) {
      fightBoss();
    }
  });
};

fightBoss();
