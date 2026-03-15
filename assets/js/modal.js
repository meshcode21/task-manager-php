
const taskViewModal = document.getElementById('taskViewModal');

let editMode = false;

function toggleEditMode() {
    editMode = !editMode;
    // 1. Get all elements
    const viewElems = ['viewTitle', 'viewDesc', 'viewStatus', 'editBtn', 'deleteBtn'];
    const editElems = ['editTitle', 'editDesc', 'editStatus', 'saveBtn', 'cancelBtn'];

    // 2. Hide viewing elements
    viewElems.forEach(id => document.getElementById(id).classList.toggle('hidden'));

    // 3. Show editing elements
    editElems.forEach(id => document.getElementById(id).classList.toggle('hidden'));
}

function toggleViewModal() {
    taskViewModal.classList.toggle('hidden');
    if (editMode)
        toggleEditMode()
}

async function saveChanges() {
    const taskId = document.getElementById('modalContainer').dataset.taskId;
    const newTitle = document.getElementById('editTitle').value;
    const newDesc = document.getElementById('editDesc').value;
    const newStatus = document.getElementById('editStatus').value;

    location.reload();

    // Send data to PHP via Fetch API
    // const response = await fetch('api/user/update.php', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({
    //         id: taskId,
    //         title: newTitle,
    //         description: newDesc,
    //         status: newStatus
    //     })
    // });

    // const result = await response.json();
    // if (result.status === 'success') {
    //     location.reload(); // Refresh to show new data
    // }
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
            loadTasks() // Refresh to show the new task in the list
        } else {
            alert("Error: " + result.message);
        }
    } catch (error) {
        console.error('Error:', error);
        alert("Something went wrong.");
    }
}