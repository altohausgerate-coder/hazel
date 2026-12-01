const grid = document.querySelector('#products');
const search = document.querySelector('#search');
const priced = document.querySelector('#priced');
const status = document.querySelector('#status');
const dialog = document.querySelector('#photo');

function photoButton(file, name) {
  const button = document.createElement('button');
  button.className = 'image-button';
  button.setAttribute('aria-label', name + ' — fotonu böyüt');
  const image = document.createElement('img');
  image.src = '' + file;
  image.alt = name;
  image.loading = 'lazy';
  button.append(image);
  button.addEventListener('click', () => {
    const preview = dialog.querySelector('img');
    preview.src = image.src;
    preview.alt = name;
    dialog.querySelector('p').textContent = name;
    dialog.showModal();
  });
  return button;
}

function render() {
  const query = search.value.trim().toLocaleLowerCase('az');
  const visible = products.filter(({name, price}) =>
    name.toLocaleLowerCase('az').includes(query) && (!priced.checked || price !== null));
  grid.replaceChildren(...visible.map(({name, image, price, size}) => {
    const card = document.createElement('article');
    card.className = 'card';
    const title = document.createElement('h3');
    title.textContent = name;
    card.append(photoButton(image, name), title);
    if (price !== null) {
      const badge = document.createElement('span');
      badge.className = 'price';
      const currency = document.createElement('small');
      currency.textContent = 'AZN';
      badge.append(String(price), currency);
      card.append(badge);
    }
    if (size) {
      const dimensions = document.createElement('span');
      dimensions.className = 'size';
      dimensions.textContent = size.replaceAll(' x ', ' × ') + ' sm';
      card.append(dimensions);
    }
    return card;
  }));
  status.textContent = visible.length ? '' : 'Məhsul tapılmadı.';
}
search.addEventListener('input', render);
priced.addEventListener('change', render);
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
const names = ['Xüsusi kolleksiya','Səkkizguşəli qutu','Xüsusi kolleksiya','Xüsusi kolleksiya','Xüsusi kolleksiya','Xüsusi kolleksiya'];
names.forEach((name,index) => {
  const card = document.createElement('article');
  card.className = 'special';
  card.append(photoButton('collection-' + (29 + index) + '.webp', name));
  document.querySelector('#special').append(card);
});
render();

