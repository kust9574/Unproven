// Бургер-меню
const burgerBtn = document.getElementById('burgerBtn');
const nav = document.getElementById('nav');

if (burgerBtn && nav) {
    burgerBtn.addEventListener('click', () => {
        nav.classList.toggle('active');
        burgerBtn.classList.toggle('active');
    });
    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            burgerBtn.classList.remove('active');
        });
    });
}

// Плавный скролл
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Кнопки темы
const lightBtn = document.getElementById('lightThemeBtn');
const darkBtn = document.getElementById('darkThemeBtn');

function setTheme(theme) {
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        if (lightBtn && darkBtn) {
            lightBtn.classList.remove('active');
            darkBtn.classList.add('active');
        }
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.remove('dark-theme');
        if (lightBtn && darkBtn) {
            darkBtn.classList.remove('active');
            lightBtn.classList.add('active');
        }
        localStorage.setItem('theme', 'light');
    }
}

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    setTheme('dark');
} else {
    setTheme('light');
}

if (lightBtn && darkBtn) {
    lightBtn.addEventListener('click', () => setTheme('light'));
    darkBtn.addEventListener('click', () => setTheme('dark'));
}

// ===== РАБОТА С ЗАДАЧАМИ (сохранение в localStorage) =====

// Загрузить задачи из localStorage
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const tasksGrid = document.getElementById('tasksGrid');
    if (!tasksGrid) return;

    if (tasks.length === 0) {
        tasksGrid.innerHTML = '<div class="empty-tasks">Пока нет задач. Нажмите «+ Добавить задачу»</div>';
        return;
    }

    tasksGrid.innerHTML = '';
    tasks.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.setAttribute('data-id', task.id);
        taskCard.innerHTML = `
            <div class="task-card__company">🔹 ${escapeHtml(task.company)}</div>
            <h3>${escapeHtml(task.title)}</h3>
            <p>${escapeHtml(task.desc)}</p>
            <div class="task-card__meta">
                <span>🔥 ${escapeHtml(task.level)}</span>
                <span>⏱ ${escapeHtml(task.days)} дней</span>
            </div>
            <button class="btn-task" onclick="completeTask(${task.id})">✅ Выполнить</button>
            <button class="btn-delete" onclick="deleteTask(${task.id})">🗑 Удалить</button>
        `;
        tasksGrid.appendChild(taskCard);
    });
}

// Сохранить задачи в localStorage
function saveTasks(tasks) {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    loadTasks(); // обновляем отображение
}

// Добавить новую задачу
function addTask(company, title, desc, level, days) {
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const newTask = {
        id: Date.now(),
        company: company,
        title: title,
        desc: desc,
        level: level,
        days: days,
        completed: false
    };
    tasks.push(newTask);
    saveTasks(tasks);
}

// Выполнить задачу (отметить как выполненную)
function completeTask(taskId) {
    let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    tasks = tasks.filter(task => task.id !== taskId); // просто удаляем выполненную задачу
    saveTasks(tasks);
    alert('Задача выполнена! Она удалена из списка. 🎉');
}

// Удалить задачу
function deleteTask(taskId) {
    if (confirm('Удалить эту задачу?')) {
        let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        tasks = tasks.filter(task => task.id !== taskId);
        saveTasks(tasks);
    }
}

// Модальное окно
function openAddTaskForm() {
    document.getElementById('addTaskModal').style.display = 'block';
}

function closeAddTaskForm() {
    document.getElementById('addTaskModal').style.display = 'none';
}

// Закрыть модалку при клике вне её
window.onclick = function (event) {
    const modal = document.getElementById('addTaskModal');
    if (event.target === modal) {
        closeAddTaskForm();
    }
}

// Обработчик формы добавления задачи
const newTaskForm = document.getElementById('newTaskForm');
if (newTaskForm) {
    newTaskForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const company = document.getElementById('taskCompany').value;
        const title = document.getElementById('taskTitle').value;
        const desc = document.getElementById('taskDesc').value;
        const level = document.getElementById('taskLevel').value;
        const days = document.getElementById('taskDays').value;

        addTask(company, title, desc, level, days);

        newTaskForm.reset();
        closeAddTaskForm();
    });
}

// Форма обратной связи
const joinForm = document.getElementById('joinForm');
if (joinForm) {
    joinForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Спасибо! Мы свяжемся с тобой в ближайшее время.');
        joinForm.reset();
    });
}

// Защита от XSS
function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// Загружаем задачи при загрузке страницы
document.addEventListener('DOMContentLoaded', loadTasks);