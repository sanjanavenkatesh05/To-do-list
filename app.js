// ==========================================
// STEP 1: GRAB THE HTML ELEMENTS
// ==========================================
const todoInput = document.getElementById('todo-input');

// 🚧 TASK: Grab the 'add-btn' and 'todo-list' elements using document.getElementById
const addBtn = 
const todoList =


    // ==========================================
    // STEP 2: LISTEN FOR THE CLICK
    // ==========================================
    // 🚧 TASK: Add a 'click' event listener to the addBtn
    addBtn.addEventListener('click', () => {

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
        const li =

    // 🚧 TASK: Set the innerText of your new 'li' to the taskText variable


    // 🚧 TASK: Use document.createElement to make a 'button' element
    const deleteBtn =
            deleteBtn.innerText = 'X';
        deleteBtn.classList.add('delete-btn');

        // ==========================================
        // STEP 4: ADD FUNCTIONALITY TO THIS SPECIFIC TASK
        // ==========================================

        // Toggle strike-through when clicking the task
        li.addEventListener('click', () => {
            // 🚧 TASK: Use classList.toggle to add/remove the 'completed' class on the 'li'

        });

        // Remove the task entirely when clicking the delete button
        deleteBtn.addEventListener('click', (event) => {
            // This stops the click from also triggering the toggle above
            event.stopPropagation();

            // 🚧 TASK: Use the .remove() method to delete the 'li' element

        });

        // ==========================================
        // STEP 5: PUT IT ON THE SCREEN
        // ==========================================

        // 🚧 TASK: Use appendChild to attach the deleteBtn INSIDE the li


        // 🚧 TASK: Use appendChild to attach the li INSIDE the todoList


        // Clear the input box for the next task
        todoInput.value = '';
    });