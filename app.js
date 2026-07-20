// ==========================================
// STEP 1: GRAB THE HTML ELEMENTS
// ==========================================
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// ==========================================
// STEP 2: LISTEN FOR THE CLICK
// ==========================================
addBtn.addEventListener('click', () => {

    const taskText = todoInput.value;

    if (taskText === '') {
        return;
    }

    // ==========================================
    // STEP 3: BUILD THE NEW TASK IN MEMORY
    // ==========================================

    // SOLUTION: Creating the list item
    const li = document.createElement('li');
    li.innerText = taskText;

    // SOLUTION: Creating the delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'X';
    deleteBtn.classList.add('delete-btn');

    // ==========================================
    // STEP 4: ADD FUNCTIONALITY TO THIS SPECIFIC TASK
    // ==========================================

    li.addEventListener('click', () => {
        // SOLUTION: Toggling the class
        li.classList.toggle('completed');
    });

    deleteBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        // SOLUTION: Removing the element
        li.remove();
    });

    // ==========================================
    // STEP 5: PUT IT ON THE SCREEN
    // ==========================================

    // SOLUTION: Attaching everything to the DOM
    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    todoInput.value = '';
});