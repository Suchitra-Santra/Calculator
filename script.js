const display = document.querySelector('.calculator .input');
const buttons = document.querySelectorAll('.calculator button');

if (display && buttons.length) {
  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const value = button.textContent.trim();

      if (value === 'AC') {
        display.value = '';
        return;
      }

      if (value === 'DEL') {
        display.value = display.value.slice(0, -1);
        return;
      }

      if (value === '=') {
        try {
          const expression = display.value.replace(/[^0-9.+\-*/%()]/g, '');
          if (!expression) {
            display.value = '';
            return;
          }

          const result = Function(`"use strict"; return (${expression})`)();
          display.value = result;
        } catch (error) {
          display.value = 'Error';
          setTimeout(() => {
            display.value = '';
          }, 800);
        }
        return;
      }

      display.value += value;
    });
  });
}
