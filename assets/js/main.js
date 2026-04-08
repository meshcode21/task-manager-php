let categoriesObject = {};
let tasksObject = {};
let currentTasks = {};

async function loadCategories() {
    const params = new URLSearchParams(window.location.search);
    // to make all task btn visible 
    const container = document.getElementById('allCategoryListContainer');
    container.querySelector('.active-project').classList.remove('active-project');
    // categoryBtn.classList.add('active-project');
    if (!params.has('category'))
        document.getElementById('allTaskBtn').classList.add('active-project');


    // Sub-function to generate the Sidebar HTML
    function createCategoryItem(item, activeClass) {
        return `<div class="row-minimal ${activeClass}" onclick="handleCategoryClick(this)">${item.category}</div>`;
    }

    // Sub-function to generate the Select Option HTML
    function createCategoryOption(item) {
        return `<option value="${item.category}">${item.category}</option>`;
    }

    try {
        const res = await fetch('/api/data/categories.php', { method: "GET" });
        const result = await res.json();
        const { categories } = result;
        categoriesObject = categories;

        const categoryListContainer = document.getElementById('categoryListContainer');
        const selectCategory = document.getElementById('selectCategory');

        // Map and Join for the Sidebar list
        categoryListContainer.innerHTML = categories.map(item => {
            // if (params.has('category')) {
            if (item.category === params.get('category')) {
                console.log('active category found...', params.get('category'))
                return createCategoryItem(item, 'active-project')
            }
            else
                return createCategoryItem(item)
        }).join('');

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

    if (!res.ok) {
        console.log(result);
    }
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
        await loadCategories();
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


async function loadTasksInObject() {

    try {
        const res = await fetch('/api/data/tasks.php');
        const result = await res.json();
        if (res.ok) {
            const { tasks } = result;
            tasksObject = tasks;
            console.log(tasks);
        } else {
            console.log("Error: ", result.message)
        }

    } catch (error) {
        console.error("Failed to load tasks:", error);
    }
}

function loadTasksInContainer(taskList) {
    const params = new URLSearchParams(window.location.search);
    const filterBtnContainer = document.getElementById('filterBtn');
    filterBtnContainer.querySelector('.active').classList.remove('active');
    const filterBtns = filterBtnContainer.querySelectorAll('.filter-btn');

    if (!params.has('status'))
        filterBtns[0].classList.add('active');
    else {
        if (params.get('status') === 'pending')
            filterBtns[1].classList.add('active');
        else
            filterBtns[2].classList.add('active');
    }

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

    const cardsContainer = document.getElementById('cardsContainer');
    // Clear container and inject new cards
    cardsContainer.innerHTML = taskList.map(task => createTaskCard(task)).join('');

}

async function currentTasksLoader() {
    const params = new URLSearchParams(window.location.search);

    const category = params.get('category');
    const status = params.get('status');

    if (category && status) {
        currentTasks = tasksObject.filter(task =>
            task.category === category && task.status === status
        );
    } else if (category && !status) {
        currentTasks = tasksObject.filter(task =>
            task.category === category
        );
    } else if (!category && status) {
        currentTasks = tasksObject.filter(task =>
            task.status === status
        );
    } else {
        currentTasks = tasksObject;
    }

}