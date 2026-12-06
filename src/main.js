const products = [
  {
    id: 1,
    name: 'Ноутбук',
    price: 32000,
    category: 'Комп’ютери',
    image: 'https://placehold.co/600x400?text=Laptop',
    sales: { week: 18 },
  },
  {
    id: 2,
    name: 'Навушники',
    price: 2500,
    category: 'Аудіо',
    image: 'https://placehold.co/600x400?text=Headphones',
    sales: { week: 26 },
  },
  {
    id: 3,
    name: 'Миша',
    price: 1200,
    category: 'Аксесуари',
    image: 'https://placehold.co/600x400?text=Mouse',
    sales: { week: 20 },
  },
  {
    id: 4,
    name: 'Клавіатура',
    price: 2800,
    category: 'Аксесуари',
    image: 'https://placehold.co/600x400?text=Keyboard',
    sales: { week: 12 },
  },
];

const sales = {
  week: [
    { label: 'Пн', value: 12 },
    { label: 'Вт', value: 19 },
    { label: 'Ср', value: 8 },
    { label: 'Чт', value: 15 },
    { label: 'Пт', value: 22 },
  ],
  month: [
    { label: '1 тиждень', value: 74 },
    { label: '2 тиждень', value: 91 },
    { label: '3 тиждень', value: 83 },
    { label: '4 тиждень', value: 108 },
  ],
};

//Task 1
const jsProducts = document.querySelector('.js-products');

function renderProducts(items) {
  const productsItems = items.map(({ id, name, price, category, image }) => {
    return `<li class="product">
                  <img src="${image}" alt="${name}" />
                  <h2>${name}</h2>
                  <p>${category}</p>
                  <p>${price} грн</p>
                  <button class="js-details" type="button" data-id="${id}">Детальніше</button>
                  </li>`;
  });

  jsProducts.innerHTML =
    productsItems.length == 0 ? 'Товарів не знайдено' : productsItems.join('');
}

renderProducts(products);

//Task 2
const form = document.querySelector('.js-search-form');
const onSubmit = e => {
  e.preventDefault();
  const query = form.elements.query.value.trim().toLowerCase();
  const filteredProducts = products.filter(product => {
    return product.name.toLowerCase().includes(query);
  });

  renderProducts(filteredProducts);
};

form.addEventListener('submit', onSubmit);

//Task 3
const onClickJsProducts = e => {
  const btn = e.target.closest('.js-details');
  if (!btn) return;

  const id = btn.getAttribute('data-id'); //btn.dataset.id
  const clickedProduct = products.find(product => product.id == id);
  openProductModal(clickedProduct);
};

jsProducts.addEventListener('click', onClickJsProducts);

//Task 4
const modal = document.querySelector('.js-modal');
const closeButton = document.querySelector('.js-modal-close');
const modalImage = document.querySelector('.js-modal-image');
const modalTitle = document.querySelector('.js-modal-title');
const modalPrice = document.querySelector('.js-modal-price');
const modalSales = document.querySelector('.js-modal-sales');

function openProductModal(product) {
  const {
    name,
    price,
    image,
    sales: { week },
  } = product;

  modalImage.src = image;
  modalImage.alt = name;
  modalTitle.textContent = name;
  modalPrice.textContent = `${price} грн`;
  modalSales.textContent = `Продажів за тиждень: ${week}`;

  modal.classList.add('is-open');
  window.addEventListener('keydown', onEscapeKeydown);
  closeButton.addEventListener('click', closeProductModal);
  modal.addEventListener('click', onBackdropClick);
}

function closeProductModal() {
  modal.classList.remove('is-open');
  window.removeEventListener('keydown', onEscapeKeydown);
  closeButton.removeEventListener('click', closeProductModal);
  modal.removeEventListener('click', onBackdropClick);
}

function onEscapeKeydown(event) {
  if (event.key !== 'Escape') return;
  closeProductModal();
}

function onBackdropClick(event) {
  if (event.target === event.currentTarget) {
    closeProductModal();
  }
}

//Task 5
const chartCanvas = document.querySelector('#sales-chart');
const periods = document.querySelector('.js-periods');
const chartSummary = document.querySelector('.js-chart-summary');

function getChartData(period) {
  const periodSales = sales[period];
  const labels = periodSales.map(({ label }) => label);
  const values = periodSales.map(({ value }) => value);
  return { labels, values };
}

const initialChartData = getChartData('week');
const salesChart = new Chart(chartCanvas, {
  type: 'bar',
  data: {
    labels: initialChartData.labels,
    datasets: [
      {
        label: 'Кількість продажів',
        data: initialChartData.values,
        backgroundColor: '#4f46e5',
      },
    ],
  },
  options: {
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  },
});

function updateChartSummary(period) {
  const periodSales = sales[period];
  const totalSales = periodSales.reduce((acc, sale) => sale.value + acc, 0);

  chartSummary.textContent = `Продажів за період: ${totalSales}`;
}

updateChartSummary('week');

periods.addEventListener('click', onPeriodClick);

function onPeriodClick(event) {
  const button = event.target.closest('button[data-period]');

  if (!button) {
    return;
  }

  const period = button.dataset.period;
  const chartData = getChartData(period);

  // Оновіть загальну кількість продажів.
  updateChartSummary(period);

  // Оновлення графіку та зміну активної кнопки зробимо в наступних кроках
  salesChart.data.labels = chartData.labels;
  salesChart.data.datasets[0].data = chartData.values;
  salesChart.update();

  const activeButton = periods.querySelector('.is-active');

  activeButton.classList.remove('is-active');
  button.classList.add('is-active');
}
