// Só no frame principal, e só se o site ainda não tiver o widget (ex.: plugin WordPress).
if (window.top === window && !document.querySelector('._access-main-css')) {
  new Accessibility.Accessibility();
}
