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

function orderLink(name, price) {
  const link = document.createElement('a');
  link.className = 'order';
  link.textContent = 'WhatsApp ilə sifariş';
  const details = price === null ? '' : ' Qiymət: ' + price + ' AZN.';
  const message = 'Salam! Hazel kataloqundan “' + name + '” qutusunu sifariş etmək istəyirəm.' + details;
  link.href = 'https://wa.me/994551042251?text=' + encodeURIComponent(message);
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  return link;
}
function render() {
  const query = search.value.trim().toLocaleLowerCase('az');
  const visible = products.filter(({name, price}) =>
    name.toLocaleLowerCase('az').includes(query) && (!priced.checked || price !== null));
  grid.replaceChildren(...visible.map(({name, image, price, size, wide}) => {
    const card = document.createElement('article');
    card.className = wide ? 'card single-view' : 'card';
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
    card.append(orderLink(name, price));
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
  card.append(photoButton('collection-' + (29 + index) + '.webp', name),orderLink(name + ' (kataloq səhifəsi ' + (29 + index) + ')',null));
  document.querySelector('#special').append(card);
});
render();


const orderStyle = document.createElement('style'); orderStyle.textContent = '.order{display:inline-block;margin-top:auto;padding:9px 12px;color:#234635;border:1px solid #a9b9a9;text-decoration:none;font-size:13px;border-radius:4px}.order:hover,.order:focus-visible{background:#234635;color:white}.special .order{margin-top:8px}'; document.head.append(orderStyle);


