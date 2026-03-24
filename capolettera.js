const bodyElement = document.body;
const buttons = document.querySelectorAll('.js-toggle');
const domine = document.getElementById('Domine');
const gravitas = document.getElementById('Gravitas');
const playwrite = document.getElementById('Playwrite');
const libertinus = document.getElementById('Libertinus');

const FontStyle = {
  DOMINE: 'Domine',
  GRAVITAS: 'Gravitas One',
  PLAYWRITE: 'Playwrite Deutschland Grundschrift',
  LIBERTINUS: 'Libertinus Mono'
};

function updateButtonStates(fontName) {
  
  bodyElement.style.fontFamily = `${fontName}, sans-serif`

  buttons.forEach(button => {
      button.classList.remove('stay-on');
  });

  switch (fontName) {
    case FontStyle.DOMINE:
      domine.classList.add('stay-on');
      break;
    case FontStyle.GRAVITAS:
      gravitas.classList.add('stay-on');
      break;
    case FontStyle.PLAYWRITE:
      playwrite.classList.add('stay-on');
      break;
    case FontStyle.LIBERTINUS:
      libertinus.classList.add('stay-on');
      break;
  }
}

buttons.forEach(button => {
    button.addEventListener('click', function() {
        const selectedFontName = FontStyle[button.id.toUpperCase()];

        updateButtonStates(selectedFontName);
    });
});

window.addEventListener('load', updateButtonStates('Domine'));