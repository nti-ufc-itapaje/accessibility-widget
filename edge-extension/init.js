// Só no frame principal, e só se o site ainda não tiver o widget (ex.: plugin WordPress).
if (window.top === window && !document.querySelector('._access-main-css')) {
  new Accessibility.Accessibility({ language: { toggle: true } });

  // Botão flutuante no azul da extensão, com etiqueta à esquerda só no hover ou no foco do teclado.
  const style = document.createElement('style');
  style.textContent = `
    ._access-icon { background: #0048FF !important; }
    ._access-icon::after {
      content: "UFC Itapajé - Acessibilidade";
      position: absolute;
      right: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%);
      padding: 8px 12px;
      border-radius: 8px;
      background: #0048FF;
      color: #fff;
      font: bold 14px/1 Arial, sans-serif;
      letter-spacing: normal;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity .2s;
    }
    ._access-icon:hover::after, ._access-icon:focus-visible::after { opacity: 1; }
  `;
  document.documentElement.appendChild(style);
}
