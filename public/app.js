// Constantes
const STORAGE_KEY = 'savings_2026';
const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];
const DAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

// Estado da aplicação
let appState = {
  currentYear: new Date().getFullYear(),
  currentMonth: new Date().getMonth(),
  selectedDate: null,
  savingsData: {}
};

// Elementos do DOM
const elements = {
  totalValue: document.getElementById('totalValue'),
  daysRecorded: document.getElementById('daysRecorded'),
  averagePerDay: document.getElementById('averagePerDay'),
  currentMonth: document.getElementById('currentMonth'),
  calendarGrid: document.getElementById('calendarGrid'),
  prevMonth: document.getElementById('prevMonth'),
  nextMonth: document.getElementById('nextMonth'),
  clearAllBtn: document.getElementById('clearAllBtn'),
  modal: document.getElementById('modal'),
  modalDate: document.getElementById('modalDate'),
  valueInput: document.getElementById('valueInput'),
  currentValueDisplay: document.getElementById('currentValueDisplay'),
  saveBtn: document.getElementById('saveBtn'),
  deleteBtn: document.getElementById('deleteBtn'),
  cancelBtn: document.getElementById('cancelBtn')
};

// Inicializar aplicação
function init() {
  loadData();
  renderCalendar();
  attachEventListeners();
}

// Carregar dados do localStorage
function loadData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      appState.savingsData = JSON.parse(stored);
    }
  } catch (error) {
    console.error('Erro ao carregar dados:', error);
  }
}

// Salvar dados no localStorage
function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState.savingsData));
    updateSummary();
    renderCalendar();
  } catch (error) {
    console.error('Erro ao salvar dados:', error);
  }
}

// Atualizar resumo (total, dias, média)
function updateSummary() {
  const values = Object.values(appState.savingsData);
  const total = values.reduce((sum, val) => sum + val, 0);
  const daysRecorded = values.length;
  const average = daysRecorded > 0 ? total / daysRecorded : 0;

  elements.totalValue.textContent = `R$ ${total.toFixed(2).replace('.', ',')}`;
  elements.daysRecorded.textContent = daysRecorded;
  elements.averagePerDay.textContent = `R$ ${average.toFixed(2).replace('.', ',')}`;
}

// Renderizar calendário
function renderCalendar() {
  const firstDay = new Date(appState.currentYear, appState.currentMonth, 1);
  const lastDay = new Date(appState.currentYear, appState.currentMonth + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === appState.currentYear && 
                         today.getMonth() === appState.currentMonth;
  const currentDay = today.getDate();

  // Atualizar título do mês
  elements.currentMonth.textContent = `${MONTH_NAMES[appState.currentMonth]} ${appState.currentYear}`;

  // Limpar grid
  elements.calendarGrid.innerHTML = '';

  // Adicionar dias vazios antes do primeiro dia
  for (let i = 0; i < startingDayOfWeek; i++) {
    const emptyDiv = document.createElement('div');
    emptyDiv.className = 'day-button empty';
    elements.calendarGrid.appendChild(emptyDiv);
  }

  // Adicionar dias do mês
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${appState.currentYear}-${String(appState.currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const value = appState.savingsData[dateStr];
    const isCurrentDay = isCurrentMonth && day === currentDay;

    const button = document.createElement('button');
    button.className = 'day-button';
    if (isCurrentDay) button.classList.add('current-day');
    if (value !== undefined) button.classList.add('has-value');

    button.innerHTML = `
      <span class="day-number">${day}</span>
      ${value !== undefined ? '<span class="value-indicator">✓</span>' : ''}
    `;

    button.addEventListener('click', () => openModal(dateStr));
    elements.calendarGrid.appendChild(button);
  }

  updateSummary();
}

// Abrir modal
function openModal(date) {
  appState.selectedDate = date;
  const [year, month, day] = date.split('-');
  const dateObj = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  const dayName = DAY_NAMES[dateObj.getDay()];
  const monthName = MONTH_NAMES[dateObj.getMonth()];

  elements.modalDate.textContent = `${dayName}, ${parseInt(day)} de ${monthName}`;

  const currentValue = appState.savingsData[date];
  if (currentValue !== undefined) {
    elements.valueInput.value = currentValue;
    elements.currentValueDisplay.textContent = `Valor atual: R$ ${currentValue.toFixed(2).replace('.', ',')}`;
    elements.currentValueDisplay.style.display = 'block';
    elements.deleteBtn.style.display = 'block';
  } else {
    elements.valueInput.value = '';
    elements.currentValueDisplay.style.display = 'none';
    elements.deleteBtn.style.display = 'none';
  }

  elements.modal.style.display = 'flex';
  elements.valueInput.focus();
}

// Fechar modal
function closeModal(event) {
  if (event && event.target !== elements.modal) return;
  elements.modal.style.display = 'none';
  appState.selectedDate = null;
}

// Salvar valor
function saveValue() {
  const value = parseFloat(elements.valueInput.value);
  if (isNaN(value) || value < 0) {
    alert('Por favor, digite um valor válido');
    return;
  }

  appState.savingsData[appState.selectedDate] = value;
  saveData();
  closeModal(null);
}

// Deletar valor
function deleteValue() {
  if (confirm('Deseja deletar este registro?')) {
    delete appState.savingsData[appState.selectedDate];
    saveData();
    closeModal(null);
  }
}

// Mês anterior
function previousMonth() {
  if (appState.currentMonth === 0) {
    appState.currentMonth = 11;
    appState.currentYear--;
  } else {
    appState.currentMonth--;
  }
  renderCalendar();
}

// Próximo mês
function nextMonth() {
  if (appState.currentMonth === 11) {
    appState.currentMonth = 0;
    appState.currentYear++;
  } else {
    appState.currentMonth++;
  }
  renderCalendar();
}

// Limpar todos os dados
function clearAllData() {
  if (confirm('Deseja deletar todos os registros? Esta ação não pode ser desfeita.')) {
    appState.savingsData = {};
    saveData();
  }
}

// Anexar event listeners
function attachEventListeners() {
  elements.prevMonth.addEventListener('click', previousMonth);
  elements.nextMonth.addEventListener('click', nextMonth);
  elements.clearAllBtn.addEventListener('click', clearAllData);
  elements.saveBtn.addEventListener('click', saveValue);
  elements.deleteBtn.addEventListener('click', deleteValue);
  elements.cancelBtn.addEventListener('click', () => closeModal(null));
  elements.modal.addEventListener('click', closeModal);

  // Permitir salvar com Enter
  elements.valueInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      saveValue();
    }
  });
}

// Iniciar quando DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
