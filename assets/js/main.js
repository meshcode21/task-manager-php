let categoriesObject = {};
let tasksObject = {};

async function loadCategories() {
    // Sub-function to generate the Sidebar HTML
    function createCategoryItem(item) {
        return `<div class="row-minimal new">${item.category}</div>`;
    }

    // Sub-function to generate the Select Option HTML
    function createCategoryOption(item) {
        return `<option value="${item.category}">${item.category}</option>`;
    }

    try {
        const res = await fetch('/api/data/categories.php');
        const result = await res.json();
        const { categories } = result;
        categoriesObject = categories;

        const categoryListContainer = document.getElementById('categoryListContainer');
        const selectCategory = document.getElementById('selectCategory');

        // Map and Join for the Sidebar list
        categoryListContainer.innerHTML = categories.map(item => createCategoryItem(item)).join('');

        // Map and Join for the Select dropdown
        selectCategory.innerHTML = categories.map(item => createCategoryOption(item)).join('');

    } catch (error) {
        console.error("Failed to load categories:", error);
    }
}

async function addNewCategory(categoryTitle) {
    categoryTitle = categoryTitle.replace(/\b\w/g, char => char.toUpperCase());

    const formData = new FormData();
    formData.append('category_title', categoryTitle);

    const res = await fetch('/api/data/categories.php', {
        method: "POST",
        body: formData
    });

    const result = await res.json();

    return result.success;
}

function handleAddCategoryBtn(btn) {
    const input = document.createElement('input');
    input.id = 'addCategoryField';
    input.classList.add('row-minimal', 'title-minimal');
    input.placeholder = 'new category...';
    document.getElementById('categoryListContainer').appendChild(input);
    input.focus();
    btn.disabled = true;
    btn.classList.toggle('disabledBtn');
    input.addEventListener('change', async (e) => {
        await addNewCategory(e.target.value);
        loadCategories();
        btn.classList.toggle('disabledBtn');
        btn.disabled = false;
    })
    input.addEventListener('blur', (e) => {
        if (e.target.value.trim() === "") {
            e.target.remove();
            btn.classList.toggle('disabledBtn');
            btn.disabled = false;
        }
    })
}


async function loadTasks() {
  
    function createTaskCard(task) {
        // Standardize status for CSS class (e.g., "Pending" becomes "status-pending")
        const statusClass = `status-${task.status.toLowerCase()}`;

        return `
        <div class="mini-task-card" data-id="${task.id}">
            <div class="status-pill ${statusClass}">${task.status}</div>

            <h3 class="task-title">${task.title}</h3>
            <p class="task-desc">${task.description}</p>

            <div class="card-footer">
                <span class="category-tag">${task.category}</span>
                <button class="view-details-btn" onclick="toggleViewModal(${task.id})">
                    View Details
                </button>
            </div>
        </div>
    `;
    }

    try {
        const cardsContainer = document.getElementById('cardsContainer');
        const res = await fetch('/api/data/tasks.php');
        const result = await res.json();
        const { tasks } = result;
        tasksObject = tasks;

        // Clear container and inject new cards
        cardsContainer.innerHTML = tasks.map(task => createTaskCard(task)).join('');

    } catch (error) {
        console.error("Failed to load tasks:", error);
    }


}

async function addNewTask() {
    
}