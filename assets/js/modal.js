
const taskViewModal = document.getElementById('taskViewModal');

let isEditModeOpen = false;

function toggleEditMode() {
    isEditModeOpen = !isEditModeOpen;
    // 1. Get all elements
    const viewElems = ['viewTitle', 'viewDesc', 'viewStatus', 'editBtn', 'deleteBtn'];
    const editElems = ['editTitle', 'editDesc', 'editStatus', 'saveBtn', 'cancelBtn'];

    // 2. Hide viewing elements
    viewElems.forEach(id => document.getElementById(id).classList.toggle('hidden'));

    // 3. Show editing elements
    editElems.forEach(id => document.getElementById(id).classList.toggle('hidden'));
}

function toggleViewModal(taskId) {
    const modal = document.getElementById('taskViewModal');
    if (taskId) {
        const task = tasksObject.find(t => t.id == taskId);

        if (task) {
            // Fill View Mode text
            document.getElementById('viewTitle').innerText = task.title;
            document.getElementById('viewDesc').innerText = task.description;
            document.getElementById('viewStatus').innerText = task.status;

            // Fill Edit Mode inputs (so they are ready if user clicks Edit)
            document.getElementById('editTitle').value = task.title;
            document.getElementById('editDesc').value = task.description;
            document.getElementById('editStatus').value = task.status.toLowerCase();

            // Update Meta Data
            const metaData = modal.querySelector('.meta-data');
            metaData.innerHTML = `
                <small>Created: ${task.created_at}</small><br>
                <small>Updated: ${task.updated_at}</small>
            `;

            // Update Category Tag
            modal.querySelector('.category-tag').innerText = task.category;

            // Dynamically change Status Pill color
            const statusPill = document.getElementById('viewStatus');
            // Remove existing status classes (like status-pending or status-completed)
            statusPill.className = 'status-pill';
            // Add the new status class
            statusPill.classList.add(`status-${task.status.toLowerCase()}`);

            // Set the ID on the save button or container for the Save function to use

            modal.querySelector('#saveBtn').setAttribute('onclick', `saveChanges(${taskId})`);
            modal.querySelector('#deleteBtn').setAttribute('onclick', `deleteTask(${taskId})`);
        }
    }


    taskViewModal.classList.toggle('hidden');
    if (isEditModeOpen) {
        toggleEditMode();
    }
}

async function saveChanges(taskId) {
    // Get the ID we stored in the modal earlier
    // const taskId = document.getElementById('taskViewModal').getAttribute('data-current-task-id');
    const editTitle = document.getElementById('editTitle').value;
    const editDesc = document.getElementById('editDesc').value;
    const editStatus = document.getElementById('editStatus').value;

    const updateData = {
        taskId,
        editTitle: editTitle,
        editDesc: editDesc,
        editStatus: editStatus
    };

    try {
        const response = await fetch('/api/data/tasks.php', {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updateData)
        });

        const result = await response.json();

        if (response.ok && result.success) {
            console.log("Success:", result.message);
            toggleViewModal(); // Close modal
            await loadTasksInObject();
            loadTasksInContainer(tasksObject);
        } else {
            alert("Update failed: " + result.message);
        }
    } catch (error) {
        console.error("Error updating task:", error);
    }
}


// Toggle Modal Visibility
function toggleAddModal() {
    const modal = document.getElementById('taskAddModal');
    modal.classList.toggle('hidden');

    // Clear inputs if opening
    if (!modal.classList.contains('hidden')) {
        document.getElementById('addTitle').value = '';
        document.getElementById('addDesc').value = '';
    }
}

// Save the New Task
async function saveNewTask() {
    const title = document.getElementById('addTitle').value;
    const desc = document.getElementById('addDesc').value;
    const category = document.getElementById('selectCategory').value;

    // console.log(category)

    if (!title) {
        alert("Please enter a task title.");
        return;
    }

    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', desc);
    formData.append('category', category);

    try {
        const response = await fetch('api/data/tasks.php', {
            method: 'POST',
            body: formData
        });


        if (response.ok) {
            const result = await response.json();
            // alert("Task added successfully!");
            toggleAddModal();
            await loadTasksInObject();
            loadTasksInContainer(tasksObject);
        } else {
            alert("Error: " + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert("Something went wrong.");
    }
}

async function deleteTask(taskId) {
    // Built-in Yes/No check
    if (confirm("Do you really want to remove this task?")) {
        try {
            const response = await fetch(`/api/data/tasks.php?id=${taskId}`, {
                method: 'DELETE'
            });

            const result = await response.json();

            if (result.success) {
                toggleViewModal(); // Close the modal
                await loadTasksInObject();
                loadTasksInContainer(tasksObject);
            } else {
                alert("Error: " + result.message);
            }
        } catch (error) {
            console.error("Delete failed:", error);
        }
    }
}