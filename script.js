// ===== APLICAÇÃO PRINCIPAL =====
const app = {
  user: null,
  planningItems: [],
  trackingItems: [],
  currentCharts: null,
  currentListType: null,
  editingItemId: null,
  editingDate: null,

  // Inicializar a aplicação
  init() {
    this.loadUser();
    if (this.user) {
      this.setupEventListeners();
      this.loadItems();
      this.updateAllCards();
      this.updateBirthdayCountdown();
      setInterval(() => this.updateBirthdayCountdown(), 1000);
      this.showMainScreen();
      this.startAnimationBackground();
    } else {
      this.showLoginScreen();
      this.setupLoginForm();
      this.startAnimationBackground();
    }
  },

  // ===== TELA DE LOGIN =====
  setupLoginForm() {
    const form = document.getElementById('login-form');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('login-name').value.trim();
      const birthday = document.getElementById('login-birthday').value;
      
      if (name && birthday) {
        this.user = { name, birthday };
        localStorage.setItem('user', JSON.stringify(this.user));
        document.getElementById('login-name').value = '';
        document.getElementById('login-birthday').value = '';
        
        this.setupEventListeners();
        this.loadItems();
        this.showMainScreen();
        this.updateAllCards();
        this.updateBirthdayCountdown();
        setInterval(() => this.updateBirthdayCountdown(), 1000);
      } else {
        alert('Por favor, preencha todos os campos');
      }
    });
  },

  loadUser() {
    const user = localStorage.getItem('user');
    this.user = user ? JSON.parse(user) : null;
  },

  showLoginScreen() {
    document.getElementById('login-screen').classList.add('active');
    document.getElementById('main-screen').style.display = 'none';
  },

  showMainScreen() {
    const loginScreen = document.getElementById('login-screen');
    const mainScreen = document.getElementById('main-screen');
    
    if (loginScreen) {
      loginScreen.classList.remove('active');
    }
    if (mainScreen) {
      mainScreen.style.display = 'block';
    }
    
    const welcomeMsg = document.getElementById('welcome-message');
    const settingsName = document.getElementById('settings-name');
    const settingsBday = document.getElementById('settings-birthday');
    
    if (welcomeMsg) {
      welcomeMsg.textContent = `Bem-vindo, ${this.user.name}!`;
    }
    if (settingsName) {
      settingsName.value = this.user.name;
    }
    if (settingsBday) {
      settingsBday.value = this.user.birthday;
    }
    
    this.switchTab('home');
  },

  // ===== NAVEGAÇÃO ENTRE ABAS =====
  setupEventListeners() {
    // Clique no título "Planejador" volta para home
    const navbarBrand = document.getElementById('navbar-brand');
    if (navbarBrand) {
      navbarBrand.addEventListener('click', () => {
        this.switchTab('home');
        // Fechar menu hambúrguer se estiver aberto
        const hamburgerBtn = document.getElementById('hamburger-btn');
        const navMenu = document.getElementById('nav-menu');
        if (hamburgerBtn && navMenu) {
          hamburgerBtn.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
      navbarBrand.style.cursor = 'pointer';
    }

    // Menu hambúrguer
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', () => {
        hamburgerBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
      });
    }

    // Fechar menu ao clicar em uma aba
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const tabName = e.target.dataset.tab;
        this.switchTab(tabName);
        // Fechar menu hambúrguer
        if (hamburgerBtn) {
          hamburgerBtn.classList.remove('active');
          navMenu.classList.remove('active');
        }
      });
    });

    // Color picker para barra de progresso
    const colorPicker = document.getElementById('progress-color');
    if (colorPicker) {
      // Carregar cor salva
      const savedColor = localStorage.getItem('progressBarColor');
      if (savedColor) {
        colorPicker.value = savedColor;
        this.updateProgressBarColor(savedColor);
      }
      
      // Atualizar cor ao mudar
      colorPicker.addEventListener('change', (e) => {
        const color = e.target.value;
        localStorage.setItem('progressBarColor', color);
        this.updateProgressBarColor(color);
      });
      
      // Atualizar cor em tempo real enquanto arrasta
      colorPicker.addEventListener('input', (e) => {
        const color = e.target.value;
        this.updateProgressBarColor(color);
      });
    }

    // Formulário de Planejamento
    document.getElementById('planning-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.addPlanningItem();
    });

    // Formulário de Acompanhamento
    document.getElementById('tracking-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.addTrackingItem();
    });

    // Alternar campos HQ/Livro no Acompanhamento
    document.querySelectorAll('input[name="tracking-category"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        document.getElementById('tracking-hq-fields').style.display = 
          e.target.value === 'hq' ? 'block' : 'none';
        document.getElementById('tracking-book-fields').style.display = 
          e.target.value === 'book' ? 'block' : 'none';
      });
    });

    // Formulário de Configurações
    document.getElementById('settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      this.updateSettings();
    });

    // Mostrar/esconder campo "Outro" de marca
    document.querySelectorAll('input[name="brand"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        document.getElementById('item-brand-other').style.display = 
          e.target.value === 'other' ? 'block' : 'none';
      });
    });

    // Mostrar/esconder campo "Outro" de categoria
    document.querySelectorAll('input[name="category"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        document.getElementById('item-category-other').style.display = 
          e.target.value === 'other' ? 'block' : 'none';
      });
    });

    // Calendário
    this.renderCalendar();
  },

  updateProgressBarColor(color) {
    const progressBar = document.getElementById('birthday-progress');
    if (progressBar) {
      progressBar.style.background = color;
      progressBar.style.boxShadow = `inset 0 2px 4px rgba(0, 0, 0, 0.1), 0 0 10px ${color}80`;
    }
  },

  switchTab(tabName) {
    // Remover ativa de todos os tabs e botões
    document.querySelectorAll('.tab-content').forEach((tab) => {
      tab.classList.remove('active');
    });
    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.remove('active');
    });

    // Adicionar ativa ao tab e botão clicado
    const tabElement = document.getElementById(tabName + '-tab');
    const btnElement = document.querySelector(`[data-tab="${tabName}"]`);
    
    if (tabElement) {
      tabElement.classList.add('active');
    }
    if (btnElement) {
      btnElement.classList.add('active');
    }

    if (tabName === 'import') {
      document.getElementById('total-items-count').textContent = 
        this.planningItems.length + this.trackingItems.length;
    }
    
    if (tabName === 'planning') {
      setTimeout(() => this.renderCalendar(), 100);
    }
  },

  // ===== PLANEJAMENTO =====
  renderCalendar() {
    const container = document.getElementById('calendar-container');
    if (!container) return;

    const today = new Date();
    let year = today.getFullYear();
    let month = today.getMonth();

    // Se já existem selects, usar seus valores
    const monthSelect = document.getElementById('calendar-month');
    const yearSelect = document.getElementById('calendar-year');
    if (monthSelect && yearSelect) {
      month = parseInt(monthSelect.value);
      year = parseInt(yearSelect.value);
    }

    let html = `
      <div style="text-align: center; margin-bottom: 20px;">
        <h3 style="color: var(--primary-color); margin-bottom: 15px;">Calendário ${month + 1}/${year}</h3>
        <select id="calendar-month" style="padding: 8px 12px; border: 2px solid var(--border-color); border-radius: 8px; margin-right: 10px;">
    `;

    for (let i = 0; i < 12; i++) {
      html += `<option value="${i}" ${i === month ? 'selected' : ''}>Mês ${i + 1}</option>`;
    }

    html += `</select>
      <select id="calendar-year" style="padding: 8px 12px; border: 2px solid var(--border-color); border-radius: 8px;">
    `;

    for (let y = today.getFullYear(); y <= 2040; y++) {
      html += `<option value="${y}" ${y === year ? 'selected' : ''}>${y}</option>`;
    }

    html += `</select></div>`;

    const table = this.buildCalendarTable(month, year);
    html += table;
    container.innerHTML = html;

    const self = this;
    document.getElementById('calendar-month').addEventListener('change', function() {
      const m = parseInt(document.getElementById('calendar-month').value);
      const y = parseInt(document.getElementById('calendar-year').value);
      self.renderCalendar();
    });

    document.getElementById('calendar-year').addEventListener('change', function() {
      const m = parseInt(document.getElementById('calendar-month').value);
      const y = parseInt(document.getElementById('calendar-year').value);
      self.renderCalendar();
    });

    // Adicionar clique aos dias
    const currentMonth = month;
    const currentYear = year;
    document.querySelectorAll('.calendar td').forEach((cell) => {
      if (!cell.classList.contains('other-month')) {
        cell.addEventListener('click', () => {
          const day = parseInt(cell.querySelector('.day-number').textContent);
          self.openAddItemModal(new Date(currentYear, currentMonth, day));
        });
      }
    });
  },

  buildCalendarTable(month, year) {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    let html = '<table class="calendar"><thead><tr>';
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
    days.forEach((day) => {
      html += `<th>${day}</th>`;
    });
    html += '</tr></thead><tbody><tr>';

    // Dias do mês anterior
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      html += `<td class="other-month"><div class="day-number">${prevMonthDays - i}</div></td>`;
    }

    // Dias do mês atual
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
      const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const itemsOnDay = this.planningItems.filter((item) => item.date === dateStr);

      html += `<td class="${isToday ? 'today' : ''}" data-date="${dateStr}" onclick="event.stopPropagation();">
        <div class="day-number">${day}</div>
        ${itemsOnDay.map((item) => `<img src="${item.photo}" class="calendar-item-photo" alt="${item.name}" title="${item.name}" data-id="${item.id}" onclick="app.editPlanningItemFromCalendar(${item.id})">`).join('')}
        ${itemsOnDay.length === 0 ? `<div style="cursor: pointer; color: #999; font-size: 0.8em; margin-top: 5px;" onclick="app.openAddItemModal(new Date(${year}, ${month}, ${day}))">+ Adicionar</div>` : ''}
      </td>`;

      if ((day + startingDayOfWeek) % 7 === 0) {
        html += '</tr><tr>';
      }
    }

    // Dias do próximo mês
    const cellsToFill = (7 - ((daysInMonth + startingDayOfWeek) % 7)) % 7;
    for (let day = 1; day <= cellsToFill; day++) {
      html += `<td class="other-month"><div class="day-number">${day}</div></td>`;
    }

    html += '</tr></tbody></table>';
    return html;
  },

  openAddItemModal(date) {
    document.getElementById('calendar-modal').style.display = 'flex';
    document.getElementById('calendar-form').onsubmit = (e) => {
      e.preventDefault();
      this.saveItemFromModal(date);
    };
  },

  saveItemFromModal(date) {
    const name = document.getElementById('modal-item-name').value;
    const price = parseFloat(document.getElementById('modal-item-price').value);
    const photo = document.getElementById('modal-item-photo').value;
    const brand = document.getElementById('modal-item-brand').value;
    const category = document.getElementById('modal-item-category').value;

    if (name && price && photo) {
      const item = {
        id: Date.now(),
        name,
        price,
        photo,
        brand,
        category,
        date: date.toISOString().split('T')[0],
        status: 'planning',
        purchased: false,
        createdAt: new Date().toISOString(),
      };

      this.planningItems.push(item);
      this.savePlanningItems();
      this.updateAllCards();
      this.renderCalendar();

      // Limpar formulário
      document.getElementById('modal-item-name').value = '';
      document.getElementById('modal-item-price').value = '';
      document.getElementById('modal-item-photo').value = '';
      document.getElementById('calendar-modal').style.display = 'none';

      alert('Item adicionado com sucesso!');
    } else {
      alert('Por favor, preencha todos os campos obrigatórios');
    }
  },

  editPlanningItemFromCalendar(itemId) {
    const item = this.planningItems.find((i) => i.id === itemId);
    if (!item) return;

    this.editingItemId = itemId;
    this.editingDate = item.date;

    document.getElementById('edit-modal-item-name').value = item.name;
    document.getElementById('edit-modal-item-price').value = item.price;
    document.getElementById('edit-modal-item-photo').value = item.photo;
    document.getElementById('edit-modal-item-brand').value = item.brand;
    document.getElementById('edit-modal-item-category').value = item.category;
    document.getElementById('edit-modal-item-purchased').checked = item.purchased;

    document.getElementById('edit-calendar-form').onsubmit = (e) => {
      e.preventDefault();
      const name = document.getElementById('edit-modal-item-name').value;
      const price = parseFloat(document.getElementById('edit-modal-item-price').value);
      const photo = document.getElementById('edit-modal-item-photo').value;
      const brand = document.getElementById('edit-modal-item-brand').value;
      const category = document.getElementById('edit-modal-item-category').value;
      const purchased = document.getElementById('edit-modal-item-purchased').checked;

      if (name && price && photo) {
        item.name = name;
        item.price = price;
        item.photo = photo;
        item.brand = brand;
        item.category = category;
        item.purchased = purchased;
        item.updatedAt = new Date().toISOString();

        this.savePlanningItems();
        this.updateAllCards();
        this.renderCalendar();
        this.renderPlanningList();
        document.getElementById('edit-calendar-modal').style.display = 'none';
        alert('Item atualizado com sucesso!');
      }
    };

    document.getElementById('edit-calendar-modal').style.display = 'flex';
  },

  deleteEditingItem() {
    if (this.editingItemId && confirm('Deseja deletar este item?')) {
      this.planningItems = this.planningItems.filter((i) => i.id !== this.editingItemId);
      this.savePlanningItems();
      this.updateAllCards();
      this.renderCalendar();
      this.renderPlanningList();
      document.getElementById('edit-calendar-modal').style.display = 'none';
      this.editingItemId = null;
      alert('Item deletado com sucesso!');
    }
  },

  addPlanningItem() {
    const name = document.getElementById('item-name').value;
    const price = parseFloat(document.getElementById('item-price').value);
    const photoUrl = document.getElementById('item-photo-url').value;
    const photoFile = document.getElementById('item-photo-file').files[0];
    let photo = photoUrl;

    // Se tiver arquivo, converter para base64
    if (photoFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        photo = e.target.result;
        this._addPlanningItemData(name, price, photo);
      };
      reader.readAsDataURL(photoFile);
    } else {
      this._addPlanningItemData(name, price, photo);
    }
  },

  _addPlanningItemData(name, price, photo) {
    const brand = document.querySelector('input[name="brand"]:checked').value;
    let finalBrand = brand;
    if (brand === 'other') {
      finalBrand = document.getElementById('item-brand-other').value || 'Outro';
    }

    const category = document.querySelector('input[name="category"]:checked').value;
    let finalCategory = category;
    if (category === 'other') {
      finalCategory = document.getElementById('item-category-other').value || 'Outro';
    }

    if (name && price && photo) {
      const item = {
        id: Date.now(),
        name,
        price,
        photo,
        brand: finalBrand,
        category: finalCategory,
        status: 'in-cart',
        purchased: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      this.planningItems.push(item);
      this.savePlanningItems();
      this.updateAllCards();
      this.renderPlanningList();

      // Limpar formulário
      document.getElementById('planning-form').reset();
      document.getElementById('item-brand-other').style.display = 'none';
      document.getElementById('item-category-other').style.display = 'none';

      alert('Item adicionado com sucesso ao planejamento!');
    } else {
      alert('Por favor, preencha todos os campos obrigatórios');
    }
  },

  // ===== ACOMPANHAMENTO =====
  addTrackingItem() {
    const name = document.getElementById('tracking-item-name').value;
    const category = document.querySelector('input[name="tracking-category"]:checked')?.value;

    if (!name || !category) {
      alert('Por favor, preencha todos os campos obrigatórios');
      return;
    }

    let item = {
      id: Date.now(),
      name,
      category,
      status: 'read',
      createdAt: new Date().toISOString(),
    };

    if (category === 'hq') {
      item.character = document.getElementById('tracking-character').value || 'Desconhecido';
      const brand = document.querySelector('input[name="tracking-brand"]:checked')?.value;
      item.brand = brand === 'other' ? document.getElementById('tracking-brand-other').value : brand;
    } else if (category === 'book') {
      item.brand = document.getElementById('tracking-brand-book').value || 'Desconhecido';
    }

    this.trackingItems.push(item);
    this.saveTrackingItems();
    this.updateAllCards();
    this.renderTrackingList();

    document.getElementById('tracking-form').reset();
    document.getElementById('tracking-hq-fields').style.display = 'none';
    document.getElementById('tracking-book-fields').style.display = 'none';

    alert('Item adicionado ao acompanhamento!');
  },

  renderPlanningList() {
    const container = document.getElementById('planning-items-list');
    if (this.planningItems.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Nenhum item adicionado ainda</p>';
      return;
    }

    let html = '<div style="margin-top: 30px;"><h3 style="color: var(--primary-color); margin-bottom: 15px;">Itens Planejados</h3>';
    this.planningItems.forEach((item) => {
      html += `
        <div class="list-item">
          <div class="list-item-info">
            <div class="list-item-name">${item.name}</div>
            <div class="list-item-details">
              Preço: R$ ${item.price.toFixed(2)} | Marca: ${item.brand} | Categoria: ${item.category} | 
              Status: ${item.purchased ? 'Comprado' : 'Não Comprado'}
            </div>
          </div>
          <div class="list-item-actions">
            <button class="toggle-btn" onclick="app.togglePurchaseStatus(${item.id})">
              ${item.purchased ? 'Marcar Não Comprado' : 'Marcar Comprado'}
            </button>
            <button class="edit-btn" onclick="app.editPlanningItem(${item.id})">Editar</button>
            <button class="delete-btn" onclick="app.deletePlanningItem(${item.id})">Excluir</button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;
  },

  renderTrackingList() {
    const container = document.getElementById('tracking-items-list');
    if (this.trackingItems.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Nenhum item adicionado ainda</p>';
      return;
    }

    let html = '<div style="margin-top: 30px;"><h3 style="color: var(--primary-color); margin-bottom: 15px;">Itens Acompanhados</h3>';
    this.trackingItems.forEach((item) => {
      html += `
        <div class="list-item">
          <div class="list-item-info">
            <div class="list-item-name">${item.name}</div>
            <div class="list-item-details">
              Categoria: ${item.category} | Marca: ${item.brand} | Status: ${item.status === 'read' ? 'Lido' : 'Não Lido'}
              ${item.character ? ` | Personagem: ${item.character}` : ''}
            </div>
          </div>
          <div class="list-item-actions">
            <button class="toggle-btn" onclick="app.toggleTrackingStatus(${item.id})">
              ${item.status === 'read' ? 'Marcar Não Lido' : 'Marcar Lido'}
            </button>
            <button class="edit-btn" onclick="app.editTrackingItem(${item.id})">Editar</button>
            <button class="delete-btn" onclick="app.deleteTrackingItem(${item.id})">Excluir</button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;
  },

  togglePurchaseStatus(itemId) {
    const item = this.planningItems.find((i) => i.id === itemId);
    if (item) {
      item.purchased = !item.purchased;
      item.updatedAt = new Date().toISOString();
      this.savePlanningItems();
      this.updateAllCards();
      this.renderPlanningList();
      alert(item.purchased ? 'Item marcado como comprado!' : 'Item marcado como não comprado!');
    }
  },

  toggleTrackingStatus(itemId) {
    const item = this.trackingItems.find((i) => i.id === itemId);
    if (item) {
      item.status = item.status === 'read' ? 'unread' : 'read';
      this.saveTrackingItems();
      this.updateAllCards();
      this.renderTrackingList();
      alert(item.status === 'read' ? 'Item marcado como lido!' : 'Item marcado como não lido!');
    }
  },

  deletePlanningItem(itemId) {
    if (confirm('Deseja realmente excluir este item?')) {
      this.planningItems = this.planningItems.filter((i) => i.id !== itemId);
      this.savePlanningItems();
      this.updateAllCards();
      this.renderPlanningList();
      this.renderCalendar();
      alert('Item excluído com sucesso!');
    }
  },

  deleteTrackingItem(itemId) {
    if (confirm('Deseja realmente excluir este item?')) {
      this.trackingItems = this.trackingItems.filter((i) => i.id !== itemId);
      this.saveTrackingItems();
      this.updateAllCards();
      this.renderTrackingList();
      alert('Item excluído com sucesso!');
    }
  },

  editPlanningItem(itemId) {
    alert('Função de edição em desenvolvimento');
  },

  editTrackingItem(itemId) {
    alert('Função de edição em desenvolvimento');
  },

  // ===== ATUALIZAÇÃO DE CARDS =====
  updateAllCards() {
    // Planejamento
    const cartTotal = this.planningItems.filter((i) => !i.purchased).length;
    const purchasedTotal = this.planningItems.filter((i) => i.purchased).length;
    const cartPrice = this.planningItems.filter((i) => !i.purchased).reduce((sum, i) => sum + i.price, 0);
    const spentTotal = this.planningItems.filter((i) => i.purchased).reduce((sum, i) => sum + i.price, 0);
    const purchasePercentage = this.planningItems.length > 0 
      ? Math.round((purchasedTotal / this.planningItems.length) * 100) 
      : 0;

    if (document.getElementById('cart-total')) {
      document.getElementById('cart-total').textContent = cartTotal;
      document.getElementById('purchased-total').textContent = purchasedTotal;
      document.getElementById('not-purchased-total').textContent = cartTotal;
      document.getElementById('purchase-percentage').textContent = purchasePercentage + '%';
      document.getElementById('cart-price').textContent = 'R$ ' + cartPrice.toFixed(2);
      document.getElementById('spent-total').textContent = 'R$ ' + spentTotal.toFixed(2);
    }

    // Acompanhamento
    const hqs = this.trackingItems.filter((i) => i.category === 'hq').length;
    const books = this.trackingItems.filter((i) => i.category === 'book').length;
    const read = this.trackingItems.filter((i) => i.status === 'read').length;
    const unread = this.trackingItems.filter((i) => i.status === 'unread').length;
    const totalTracking = this.trackingItems.length;
    const trackingPercentage = totalTracking > 0 ? Math.round((read / totalTracking) * 100) : 0;

    if (document.getElementById('total-hqs')) {
      document.getElementById('total-hqs').textContent = hqs;
      document.getElementById('total-books').textContent = books;
      document.getElementById('total-read').textContent = read;
      document.getElementById('total-unread').textContent = unread;
      document.getElementById('total-percentage').textContent = trackingPercentage + '%';
    }

    // Atualizar datas próximas
    this.updateUpcomingItems();
  },

  updateUpcomingItems() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Itens com data definida
    const itemsWithDate = this.planningItems.filter((item) => item.date);
    
    // Contar próximos e passados
    let upcoming = 0;
    let passed = 0;
    let nearestDate = null;
    let nearestDiff = Infinity;

    itemsWithDate.forEach((item) => {
      const itemDate = new Date(item.date + 'T00:00:00');
      const diff = itemDate - today;

      if (diff < 0) {
        passed++;
      } else if (diff >= 0) {
        upcoming++;
        if (diff < nearestDiff) {
          nearestDiff = diff;
          nearestDate = itemDate;
        }
      }
    });

    if (document.getElementById('upcoming-count')) {
      document.getElementById('upcoming-count').textContent = upcoming;
      document.getElementById('passed-count').textContent = passed;
      
      if (nearestDate) {
        const day = String(nearestDate.getDate()).padStart(2, '0');
        const month = String(nearestDate.getMonth() + 1).padStart(2, '0');
        document.getElementById('nearest-date').textContent = `${day}/${month}`;
      } else {
        document.getElementById('nearest-date').textContent = '-';
      }
    }
  },

  updateBirthdayCountdown() {
    const today = new Date();
    const [year, month, day] = this.user.birthday.split('-');
    let nextBirthday = new Date(today.getFullYear(), parseInt(month) - 1, parseInt(day));

    if (nextBirthday < today) {
      nextBirthday = new Date(today.getFullYear() + 1, parseInt(month) - 1, parseInt(day));
    }

    // Calcular o aniversário do ano anterior para saber quantos dias faltam
    const lastBirthday = new Date(nextBirthday.getFullYear() - 1, parseInt(month) - 1, parseInt(day));
    
    const diff = nextBirthday - today;
    const daysTotal = nextBirthday - lastBirthday;
    const daysElapsed = today - lastBirthday;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    // Calcular percentual de progresso (quanto do ano se passou)
    const progressPercent = (daysElapsed / daysTotal) * 100;

    document.getElementById('birthday-progress').style.width = Math.max(0, Math.min(100, progressPercent)) + '%';
    document.getElementById('birthday-countdown').textContent = 
      `Faltam ${days} dias, ${hours} horas, ${minutes} minutos e ${seconds} segundos para seu aniversário!`;
  },

  // ===== DASHBOARD E LISTA =====
  showDashboard(type) {
    this.currentListType = type;
    document.getElementById('dashboard-modal').style.display = 'flex';
    this.renderCharts(type);
  },

  renderCharts(type) {
    const items = type === 'planning' ? this.planningItems : this.trackingItems;

    if (type === 'planning') {
      const brands = {};
      items.forEach((item) => {
        brands[item.brand] = (brands[item.brand] || 0) + 1;
      });

      // Gráfico de Barras
      const ctx1 = document.getElementById('chart-bar').getContext('2d');
      if (this.currentCharts) {
        this.currentCharts.forEach((chart) => chart.destroy());
      }
      const chartBar = new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: Object.keys(brands),
          datasets: [
            {
              label: 'Quantidade por Marca',
              data: Object.values(brands),
              backgroundColor: ['#1e88e5', '#43a047', '#e53935'],
            },
          ],
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: true },
          },
        },
      });

      // Gráfico de Pizza
      const ctx2 = document.getElementById('chart-pie').getContext('2d');
      const chartPie = new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['Comprado', 'Não Comprado'],
          datasets: [
            {
              data: [
                items.filter((i) => i.purchased).length,
                items.filter((i) => !i.purchased).length,
              ],
              backgroundColor: ['#43a047', '#e53935'],
            },
          ],
        },
      });

      // Gráfico de Linha
      const ctx3 = document.getElementById('chart-line').getContext('2d');
      const chartLine = new Chart(ctx3, {
        type: 'line',
        data: {
          labels: Object.keys(brands),
          datasets: [
            {
              label: 'Preço por Marca',
              data: Object.keys(brands).map((brand) =>
                items.filter((i) => i.brand === brand).reduce((sum, i) => sum + i.price, 0)
              ),
              borderColor: '#1e88e5',
              backgroundColor: 'rgba(30, 136, 229, 0.1)',
            },
          ],
        },
      });

      this.currentCharts = [chartBar, chartPie, chartLine];
    } else {
      // Acompanhamento
      const brands = {};
      items.forEach((item) => {
        brands[item.brand] = (brands[item.brand] || 0) + 1;
      });

      const ctx1 = document.getElementById('chart-bar').getContext('2d');
      if (this.currentCharts) {
        this.currentCharts.forEach((chart) => chart.destroy());
      }
      const chartBar = new Chart(ctx1, {
        type: 'bar',
        data: {
          labels: Object.keys(brands),
          datasets: [
            {
              label: 'Quantidade por Marca',
              data: Object.values(brands),
              backgroundColor: ['#1e88e5', '#43a047', '#e53935'],
            },
          ],
        },
      });

      const ctx2 = document.getElementById('chart-pie').getContext('2d');
      const chartPie = new Chart(ctx2, {
        type: 'doughnut',
        data: {
          labels: ['Lidos', 'Não Lidos'],
          datasets: [
            {
              data: [
                items.filter((i) => i.status === 'read').length,
                items.filter((i) => i.status === 'unread').length,
              ],
              backgroundColor: ['#43a047', '#e53935'],
            },
          ],
        },
      });

      const ctx3 = document.getElementById('chart-line').getContext('2d');
      const chartLine = new Chart(ctx3, {
        type: 'line',
        data: {
          labels: Object.keys(brands),
          datasets: [
            {
              label: 'Quantidade por Marca',
              data: Object.values(brands),
              borderColor: '#1e88e5',
              backgroundColor: 'rgba(30, 136, 229, 0.1)',
            },
          ],
        },
      });

      this.currentCharts = [chartBar, chartPie, chartLine];
    }
  },

  showList(type) {
    this.currentListType = type;
    document.getElementById('list-modal').style.display = 'flex';
    this.renderListModal(type);
  },

  renderListModal(type) {
    const items = type === 'planning' ? this.planningItems : this.trackingItems;
    const container = document.getElementById('list-items-container');

    if (items.length === 0) {
      container.innerHTML = '<p style="text-align: center; color: var(--text-secondary);">Nenhum item encontrado</p>';
      return;
    }

    let html = '<div style="margin-top: 20px;">';
    items.forEach((item) => {
      html += `
        <div class="list-item">
          <div class="list-item-info">
            <div class="list-item-name">${item.name}</div>
            <div class="list-item-details">
              ${type === 'planning' ? `Preço: R$ ${item.price.toFixed(2)} | Marca: ${item.brand} | ${item.purchased ? 'Comprado' : 'Não Comprado'}` : `Marca: ${item.brand} | ${item.status === 'read' ? 'Lido' : 'Não Lido'}`}
            </div>
          </div>
          <div class="list-item-actions">
            <button class="delete-btn" onclick="app.${type === 'planning' ? 'deletePlanningItem' : 'deleteTrackingItem'}(${item.id})">Excluir</button>
          </div>
        </div>
      `;
    });
    html += '</div>';
    container.innerHTML = html;
  },

  // ===== DADOS PREEXISTENTES =====
  copyAllData() {
    const data = {
      user: this.user,
      planning: this.planningItems,
      tracking: this.trackingItems,
    };
    const json = JSON.stringify(data, null, 2);
    navigator.clipboard.writeText(json);
    alert('Dados copiados para a área de transferência!');
  },

  showPasteModal() {
    document.getElementById('paste-modal').style.display = 'flex';
  },

  pasteData() {
    const json = document.getElementById('paste-data').value.trim();
    if (!json) {
      alert('Por favor, cole os dados no campo de texto');
      return;
    }
    try {
      const data = JSON.parse(json);
      if (data.planning) {
        this.planningItems = Array.isArray(data.planning) ? data.planning : [];
        this.savePlanningItems();
      }
      if (data.tracking) {
        this.trackingItems = Array.isArray(data.tracking) ? data.tracking : [];
        this.saveTrackingItems();
      }
      this.updateAllCards();
      this.renderPlanningList();
      this.renderTrackingList();
      document.getElementById('paste-data').value = '';
      document.getElementById('paste-modal').style.display = 'none';
      alert('Dados colados com sucesso!');
    } catch (error) {
      console.error('Erro ao colar:', error);
      alert('Erro ao processar dados. Verifique se o JSON está correto.\n\nErro: ' + error.message);
    }
  },

  printData() {
    const printWindow = window.open('', '_blank');
    
    // Calcular dados
    const cartTotal = this.planningItems.filter((i) => !i.purchased).length;
    const purchasedTotal = this.planningItems.filter((i) => i.purchased).length;
    const hqs = this.trackingItems.filter((i) => i.category === 'hq').length;
    const books = this.trackingItems.filter((i) => i.category === 'book').length;
    const read = this.trackingItems.filter((i) => i.status === 'read').length;
    const unread = this.trackingItems.filter((i) => i.status === 'unread').length;

    let content = `
      <html>
        <head>
          <title>Impressão - Planejador</title>
          <meta charset="UTF-8">
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: Arial, sans-serif; 
              padding: 15px;
              background: linear-gradient(135deg, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
                          url('https://www.marcoguglie.it/Codepen/AnimatedHeaderBg/demo-1/img/demo-1-bg.jpg');
              background-size: cover;
              background-position: center;
            }
            @page { margin: 10mm; size: A4; }
            .container { max-width: 100%; }
            .header {
              background: rgba(255,255,255,0.95);
              padding: 15px;
              border-radius: 8px;
              margin-bottom: 10px;
              text-align: center;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              page-break-after: avoid;
            }
            .header h1 { color: #1e88e5; font-size: 22px; margin-bottom: 8px; }
            .header p { color: #666; font-size: 12px; margin: 2px 0; }
            .content-section {
              background: rgba(255,255,255,0.95);
              padding: 12px;
              border-radius: 8px;
              margin-bottom: 8px;
              box-shadow: 0 2px 8px rgba(0,0,0,0.1);
              page-break-inside: avoid;
            }
            .content-section h2 { 
              color: #1e88e5; 
              font-size: 14px; 
              margin-bottom: 10px;
              border-bottom: 2px solid #43a047;
              padding-bottom: 5px;
            }
            .cards-grid {
              display: grid;
              grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
              gap: 8px;
            }
            .card {
              background: linear-gradient(135deg, #f0f8ff, #ffffff);
              padding: 10px;
              border-radius: 6px;
              text-align: center;
              border: 2px solid #1e88e5;
            }
            .card-number { font-size: 18px; font-weight: bold; color: #1e88e5; }
            .card-label { font-size: 11px; color: #666; text-transform: uppercase; margin-top: 3px; }
            table.calendar {
              width: 100%;
              border-collapse: collapse;
              font-size: 10px;
            }
            .calendar th {
              background: #1e88e5;
              color: white;
              padding: 4px;
              text-align: center;
              font-weight: bold;
            }
            .calendar td {
              border: 1px solid #ddd;
              padding: 4px;
              height: 50px;
              vertical-align: top;
              font-size: 9px;
            }
            .calendar .day-number { font-weight: bold; margin-bottom: 2px; }
            .calendar img { max-width: 35px; max-height: 35px; margin: 1px; }
            @media print {
              body { background-color: white; }
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Planejador de Quadrinhos e Livros</h1>
              <p><strong>Usuário:</strong> ${this.user.name}</p>
              <p><strong>Data:</strong> ${new Date().toLocaleDateString('pt-BR')}</p>
            </div>

            <div class="content-section">
              <h2>📊 Resumo do Planejamento</h2>
              <div class="cards-grid">
                <div class="card">
                  <div class="card-number">${cartTotal}</div>
                  <div class="card-label">No Carrinho</div>
                </div>
                <div class="card">
                  <div class="card-number">${purchasedTotal}</div>
                  <div class="card-label">Comprado</div>
                </div>
              </div>
            </div>

            <div class="content-section">
              <h2>📚 Resumo do Acompanhamento</h2>
              <div class="cards-grid">
                <div class="card">
                  <div class="card-number">${hqs}</div>
                  <div class="card-label">HQs</div>
                </div>
                <div class="card">
                  <div class="card-number">${books}</div>
                  <div class="card-label">Livros</div>
                </div>
                <div class="card">
                  <div class="card-number">${read}</div>
                  <div class="card-label">Lidos</div>
                </div>
                <div class="card">
                  <div class="card-number">${unread}</div>
                  <div class="card-label">Não Lidos</div>
                </div>
              </div>
            </div>

            <div class="content-section">
              <h2>📅 Calendário de Planejamento</h2>
              ${this.buildCalendarTableForPrint()}
            </div>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(content);
    printWindow.document.close();
    setTimeout(() => printWindow.print(), 250);
  },

  buildCalendarTableForPrint() {
    const today = new Date();
    const month = today.getMonth();
    const year = today.getFullYear();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    let html = '<table class="calendar"><thead><tr>';
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sab'];
    days.forEach((day) => {
      html += `<th>${day}</th>`;
    });
    html += '</tr></thead><tbody><tr>';

    // Dias do mês anterior
    const prevMonthDays = new Date(year, month, 0).getDate();
    for (let i = startingDayOfWeek - 1; i >= 0; i--) {
      html += `<td></td>`;
    }

    // Dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const itemsOnDay = this.planningItems.filter((item) => item.date === dateStr);

      html += `<td>
        <div class="day-number">${day}</div>
        ${itemsOnDay.map((item) => `<img src="${item.photo}" alt="${item.name}">`).join('')}
      </td>`;

      if ((day + startingDayOfWeek) % 7 === 0) {
        html += '</tr><tr>';
      }
    }

    // Dias do próximo mês
    const cellsToFill = (7 - ((daysInMonth + startingDayOfWeek) % 7)) % 7;
    for (let day = 1; day <= cellsToFill; day++) {
      html += `<td></td>`;
    }

    html += '</tr></tbody></table>';
    return html;
  },

  // ===== CONFIGURAÇÕES =====
  updateSettings() {
    const name = document.getElementById('settings-name').value;
    const birthday = document.getElementById('settings-birthday').value;

    if (name && birthday) {
      this.user = { name, birthday };
      localStorage.setItem('user', JSON.stringify(this.user));
      document.getElementById('welcome-message').textContent = `Bem-vindo, ${name}!`;
      alert('Configurações atualizadas com sucesso!');
    }
  },

  logout() {
    if (confirm('Deseja realmente sair? Seus dados serão deletados!')) {
      localStorage.clear();
      this.user = null;
      this.planningItems = [];
      this.trackingItems = [];
      this.showLoginScreen();
      document.getElementById('login-form').reset();
      location.reload();
    }
  },

  // ===== PERSISTÊNCIA DE DADOS =====
  loadItems() {
    const planning = localStorage.getItem('planningItems');
    const tracking = localStorage.getItem('trackingItems');
    this.planningItems = planning ? JSON.parse(planning) : [];
    this.trackingItems = tracking ? JSON.parse(tracking) : [];
    this.renderPlanningList();
    this.renderTrackingList();
  },

  savePlanningItems() {
    localStorage.setItem('planningItems', JSON.stringify(this.planningItems));
  },

  saveTrackingItems() {
    localStorage.setItem('trackingItems', JSON.stringify(this.trackingItems));
  },

  // ===== ANIMAÇÃO DE FUNDO =====
  startAnimationBackground() {
    // Procurar por canvas - usa demo-canvas se na tela de login, senão background-canvas
    const demoCanvas = document.getElementById('demo-canvas');
    const backgroundCanvas = document.getElementById('background-canvas');
    
    let canvas = (demoCanvas && demoCanvas.offsetParent !== null) ? demoCanvas : backgroundCanvas;
    
    if (!canvas) {
      console.warn('Canvas não encontrado para animação de fundo');
      return;
    }

    console.log('Canvas de animação carregado:', canvas.id);

    let width, height, ctx, points, target, animateHeader = true;

    // Aguardar um pouco para garantir que o canvas está pronto
    setTimeout(() => {
      initHeader();
      initAnimation();
      addListeners();
    }, 50);

    function initHeader() {
      // Para demo-canvas (login), usar a altura da janela
      if (canvas.id === 'demo-canvas') {
        width = window.innerWidth;
        height = window.innerHeight;
      } else {
        // Para background-canvas (principal), ocupar toda a altura disponível
        width = window.innerWidth;
        height = window.innerHeight - 60; // 60px da navbar
      }
      
      target = { x: width / 2, y: height / 2 };

      let largeHeader = document.getElementById('large-header');
      if (largeHeader) {
        largeHeader.style.height = height + 'px';
      }

      // Posicionar canvas como background
      canvas.style.position = 'fixed';
      canvas.style.top = canvas.id === 'demo-canvas' ? '0' : '60px';
      canvas.style.left = '0';
      canvas.style.width = '100%';
      canvas.style.height = height + 'px';
      canvas.style.zIndex = '-1';
      canvas.style.pointerEvents = 'none';

      // Garantir que o canvas tem o tamanho correto
      canvas.width = width;
      canvas.height = height;
      ctx = canvas.getContext('2d');

      // create points
      points = [];
      for (let x = 0; x < width; x = x + width / 20) {
        for (let y = 0; y < height; y = y + height / 20) {
          let px = x + Math.random() * width / 20;
          let py = y + Math.random() * height / 20;
          let p = { x: px, originX: px, y: py, originY: py };
          points.push(p);
        }
      }

      // for each point find the 5 closest points
      for (let i = 0; i < points.length; i++) {
        let closest = [];
        let p1 = points[i];
        for (let j = 0; j < points.length; j++) {
          let p2 = points[j];
          if (!(p1 == p2)) {
            let placed = false;
            for (let k = 0; k < 5; k++) {
              if (!placed) {
                if (closest[k] == undefined) {
                  closest[k] = p2;
                  placed = true;
                }
              }
            }

            for (let k = 0; k < 5; k++) {
              if (!placed) {
                if (getDistance(p1, p2) < getDistance(p1, closest[k])) {
                  closest[k] = p2;
                  placed = true;
                }
              }
            }
          }
        }
        p1.closest = closest;
      }

      // assign a circle to each point
      for (let i in points) {
        let c = new Circle(points[i], 2 + Math.random() * 2, 'rgba(30,136,229,0.5)');
        points[i].circle = c;
      }
    }

    // Event handling
    function addListeners() {
      if (!('ontouchstart' in window)) {
        window.addEventListener('mousemove', mouseMove);
      }
      window.addEventListener('scroll', scrollCheck);
      window.addEventListener('resize', resize);
    }

    function mouseMove(e) {
      let posx = 0, posy = 0;
      if (e.pageX || e.pageY) {
        posx = e.pageX;
        posy = e.pageY;
      } else if (e.clientX || e.clientY) {
        posx = e.clientX + document.body.scrollLeft + document.documentElement.scrollLeft;
        posy = e.clientY + document.body.scrollTop + document.documentElement.scrollTop;
      }
      target.x = posx;
      target.y = posy;
    }

    function scrollCheck() {
      if (document.body.scrollTop > height) animateHeader = false;
      else animateHeader = true;
    }

    function resize() {
      width = window.innerWidth;
      if (canvas.id === 'demo-canvas') {
        height = window.innerHeight;
      } else {
        height = window.innerHeight - 60;
      }
      
      let largeHeader = document.getElementById('large-header');
      if (largeHeader) {
        largeHeader.style.height = height + 'px';
      }
      canvas.width = width;
      canvas.height = height;
      canvas.style.height = height + 'px';
    }

    // animation
    function initAnimation() {
      animate();
      for (let i in points) {
        shiftPoint(points[i]);
      }
    }

    function animate() {
      if (animateHeader) {
        ctx.clearRect(0, 0, width, height);
        for (let i in points) {
          // detect points in range
          if (Math.abs(getDistance(target, points[i])) < 4000) {
            points[i].active = 0.3;
            points[i].circle.active = 0.6;
          } else if (Math.abs(getDistance(target, points[i])) < 20000) {
            points[i].active = 0.1;
            points[i].circle.active = 0.3;
          } else if (Math.abs(getDistance(target, points[i])) < 40000) {
            points[i].active = 0.02;
            points[i].circle.active = 0.1;
          } else {
            points[i].active = 0;
            points[i].circle.active = 0;
          }

          drawLines(points[i]);
          points[i].circle.draw();
        }
      }
      requestAnimationFrame(animate);
    }

    function shiftPoint(p) {
      let targetX = p.originX - 50 + Math.random() * 100;
      let targetY = p.originY - 50 + Math.random() * 100;
      let duration = 1000 + 1000 * Math.random();
      let startTime = Date.now();
      let startX = p.x;
      let startY = p.y;

      function easeInOutCirc(t) {
        return t < 0.5 ? -0.5 * (Math.cos(Math.PI * t) - 1) : 0.5 * (Math.sin(Math.PI * t) + 1);
      }

      function animateToPoint() {
        let elapsed = Date.now() - startTime;
        let progress = Math.min(elapsed / duration, 1);
        let easeProgress = easeInOutCirc(progress);

        p.x = startX + (targetX - startX) * easeProgress;
        p.y = startY + (targetY - startY) * easeProgress;

        if (progress < 1) {
          requestAnimationFrame(animateToPoint);
        } else {
          shiftPoint(p);
        }
      }

      animateToPoint();
    }

    // Canvas manipulation
    function drawLines(p) {
      if (!p.active) return;
      for (let i in p.closest) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.closest[i].x, p.closest[i].y);
        ctx.strokeStyle = 'rgba(30,136,229,' + p.active + ')';
        ctx.stroke();
      }
    }

    function Circle(pos, rad, color) {
      let _this = this;

      // constructor
      (function() {
        _this.pos = pos || null;
        _this.radius = rad || null;
        _this.color = color || null;
      })();

      this.draw = function() {
        if (!_this.active) return;
        ctx.beginPath();
        ctx.arc(_this.pos.x, _this.pos.y, _this.radius, 0, 2 * Math.PI, false);
        ctx.fillStyle = 'rgba(30,136,229,' + _this.active + ')';
        ctx.fill();
      };
    }

    // Util
    function getDistance(p1, p2) {
      return Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2);
    }
  },
};

// Inicializar quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
  app.init();
});