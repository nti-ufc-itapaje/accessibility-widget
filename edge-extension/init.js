// Só no frame principal, e só se o site ainda não tiver o widget (ex.: plugin WordPress).
if (window.top === window && !document.querySelector('._access-main-css')) {
  new Accessibility.Accessibility({ language: { toggle: true }, hotkeys: { enabled: true } });

  // Botão flutuante no azul da extensão, com etiqueta pequena embaixo.
  const style = document.createElement('style');
  style.textContent = `
    ._access-icon { background: #0048FF !important; }
    ._access-icon::after {
      content: "UFC Itapajé\\A Acessibilidade";
      position: absolute;
      top: calc(100% + 10px);
      left: 50%;
      transform: translateX(-50%);
      width: 62px;
      padding: 3px 0;
      border-radius: 6px;
      background: #0048FF;
      color: #fff;
      font: bold 8px/1.2 Arial, sans-serif;
      letter-spacing: normal;
      word-spacing: normal;
      text-align: center;
      white-space: pre;
    }
  `;
  document.documentElement.appendChild(style);
}
