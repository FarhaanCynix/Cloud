document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const todoCategory = document.getElementById('todo-category');
    const todoPriority = document.getElementById('todo-priority');
    const addButton = document.getElementById('add-todo-btn');
    const todoList = document.getElementById('todo-list');
    
    const totalCount = document.getElementById('total-count');
    const completedCount = document.getElementById('completed-count');

    let totalTasks = 0;
    let completedTasks = 0;

    function updateStats() {
        totalCount.textContent = totalTasks;
        completedCount.textContent = completedTasks;
    }

    function addTask() {
        const taskText = todoInput.value.trim();
        if (taskText === '') return;

        const category = todoCategory.value;
        const priority = todoPriority.value;

        // Cipta baris task list item (li)
        const li = document.createElement('li');
        li.style.background = 'rgba(255,255,255,0.03)';
        li.style.padding = '15px 20px';
        li.style.borderRadius = '15px';
        li.style.border = '1px solid rgba(255,255,255,0.08)';
        li.style.display = 'flex';
        li.style.justify = 'space-between';
        li.style.alignItems = 'center';
        li.style.flexWrap = 'wrap';
        li.style.gap = '10px';
        li.style.transition = '0.3s';

        // Bahagian Kiri: Teks & Badges
        const leftSide = document.createElement('div');
        leftSide.style.display = 'flex';
        leftSide.style.alignItems = 'center';
        leftSide.style.gap = '12px';
        leftSide.style.flex = '1';

        // Checkbox untuk tandakan siap
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.style.cursor = 'pointer';
        checkbox.style.transform = 'scale(1.2)';

        // Teks Deskripsi Tugasan
        const textSpan = document.createElement('span');
        textSpan.textContent = taskText;
        textSpan.style.color = 'white';
        textSpan.style.fontSize = '0.95rem';
        textSpan.style.transition = '0.3s';

        // Badge Kategori (cth: Frontend)
        const catBadge = document.createElement('span');
        catBadge.textContent = category;
        catBadge.style.fontSize = '0.75rem';
        catBadge.style.padding = '4px 10px';
        catBadge.style.borderRadius = '50px';
        catBadge.style.background = 'rgba(255,255,255,0.08)';
        catBadge.style.color = '#94a3b8';

        // Badge Priority (Low, Medium, High)
        const priorityBadge = document.createElement('span');
        priorityBadge.textContent = priority;
        priorityBadge.style.fontSize = '0.75rem';
        priorityBadge.style.padding = '4px 10px';
        priorityBadge.style.borderRadius = '50px';
        priorityBadge.style.fontWeight = '600';
        
        if (priority === 'High') {
            priorityBadge.style.background = 'rgba(239,68,68,0.15)';
            priorityBadge.style.color = '#ef4444';
        } else if (priority === 'Medium') {
            priorityBadge.style.background = 'rgba(245,158,11,0.15)';
            priorityBadge.style.color = '#f59e0b';
        } else {
            priorityBadge.style.background = 'rgba(16,185,129,0.15)';
            priorityBadge.style.color = '#10b981';
        }

        // Jalankan event bila checkbox diklik
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                textSpan.style.textDecoration = 'line-through';
                textSpan.style.color = '#64748b';
                li.style.opacity = '0.6';
                completedTasks++;
            } else {
                textSpan.style.textDecoration = 'none';
                textSpan.style.color = 'white';
                li.style.opacity = '1';
                completedTasks--;
            }
            updateStats();
        });

        // Butang Padam (Delete Action)
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '🗑️';
        deleteBtn.style.background = 'none';
        deleteBtn.style.border = 'none';
        deleteBtn.style.cursor = 'pointer';
        deleteBtn.style.fontSize = '1.1rem';
        deleteBtn.style.transition = '0.2s';
        deleteBtn.addEventListener('mouseover', () => deleteBtn.style.transform = 'scale(1.2)');
        deleteBtn.addEventListener('mouseout', () => deleteBtn.style.transform = 'scale(1)');
        
        deleteBtn.addEventListener('click', () => {
            if (checkbox.checked) {
                completedTasks--;
            }
            totalTasks--;
            li.remove();
            updateStats();
        });

        // Gabungkan elemen kiri
        leftSide.appendChild(checkbox);
        leftSide.appendChild(textSpan);
        leftSide.appendChild(catBadge);
        leftSide.appendChild(priorityBadge);

        // Masukkan ke dalam baris list utama
        li.appendChild(leftSide);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);

        // Kemas kini kaunter global
        totalTasks++;
        updateStats();

        // Reset input box
        todoInput.value = '';
    }

    addButton.addEventListener('click', addTask);
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addTask();
    });
});