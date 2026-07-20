// ==========================================
// STEP 1: GRAB THE HTML ELEMENTS
// ==========================================
const todoInput = document.getElementById('todo-input');

// 🚧 TASK: Grab the 'add-btn' and 'todo-list' elements using document.getElementById
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
// why : it finds the element using its id and store that button in the variable addBtn. 
// why : it creates unordered list of items where all the task will be dispalyed.


    // ==========================================
    // STEP 2: LISTEN FOR THE CLICK
    // ==========================================
    // 🚧 TASK: Add a 'click' event listener to the addBtn
    function addTask() {

        // 1. Get what the user typed in the input box
        const taskText = todoInput.value;

        // 2. Stop if the input is empty (don't add blank tasks)
        if (taskText === '') {
            return;
        }

        // ==========================================
        // STEP 3: BUILD THE NEW TASK IN MEMORY
        // ==========================================

        // 🚧 TASK: Use document.createElement to make an 'li' element
        const li = document.createElement('li');
        // why : it creates a new list item element in memory that will represent the task.

    // 🚧 TASK: Set the innerText of your new 'li' to the taskText variable
        li.innerText = taskText;

    // 🚧 TASK: Use document.createElement to make a 'button' element
    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'X';
    deleteBtn.classList.add('delete-btn');

        const completeBtn = document.createElement('button');
        completeBtn.innerText = '✓';
        completeBtn.classList.add('complete-btn');

        // ==========================================
        // STEP 4: ADD FUNCTIONALITY TO THIS SPECIFIC TASK
        // ==========================================

        // Toggle strike-through when clicking the task
        completeBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    li.classList.toggle('completed');
});
        // why : It adds the class if it isn't there and removes it if it is.

        // Remove the task entirely when clicking the delete button
        deleteBtn.addEventListener('click', (event) => {
            // This stops the click from also triggering the toggle above
            event.stopPropagation();

            li.remove();
            // why : It removes the task from the list when the delete button is clicked.
        });

        // ==========================================
        // STEP 5: PUT IT ON THE SCREEN
        // ==========================================
        li.appendChild(completeBtn);
        li.appendChild(deleteBtn);
        // putting the X button inside the task item.so that task item contains its own delete button.
        todoList.appendChild(li);
        // put the completed task item into the main list on the webpage(the browser display the task in the screen)


        // Clear the input box for the next task
        todoInput.value = '';
    }
    addBtn.addEventListener('click', addTask);
    todoInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        addTask();
    }
});