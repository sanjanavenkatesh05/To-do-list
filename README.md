# 🚨 Mission: Vanilla JS DOM Rescue

Welcome to Day 3! The UI/UX team has just handed off a gorgeous, dark-mode To-Do list application. The HTML is perfectly structured, and the CSS is flawless. 

There is just one massive problem: the backend developer quit before writing a single line of JavaScript. Right now, it is a beautiful webpage that does absolutely nothing.

### Your Objective
You need to bring this static UI to life using pure Vanilla JavaScript. No React, no external libraries—just raw, imperative DOM manipulation. Open `app.js` and look for the `🚧 TASK:` comments. Fill in the missing code to make the app work!

---

## 🛠️ How to Start
1. **Clone this repository** to your local machine.
2. **Open the folder** in VS Code.
3. Right-click `index.html` and select **Open with Live Server**.
4. Open `app.js` and start coding!

---

## 📋 The Technical Playbook (What you need to use)

If you get stuck, here is the exact list of JavaScript tools and methods you will need to complete the tasks in `app.js`.

### Step 1: Grabbing the Elements
You cannot change the webpage if JavaScript doesn't know where the elements are.
* **What to use:** `document.getElementById('the-id-name')`
* **Goal:** Store the Add button and the empty `<ul>` list in `const` variables so you can use them later.

### Step 2: Listening for the Click & Getting Data
The app needs to know when the user clicks the "Add Task" button, and it needs to read what they typed.
* **What to use:** `yourButtonVariable.addEventListener('click', () => { ... })`
* **What to use:** `todoInput.value` (This reads the text inside the input box).

### Step 3: Building the Task in Memory
When the user adds a task, you have to build the HTML for it from scratch using JavaScript before putting it on the screen.
* **What to use:** `document.createElement('li')` to make the list item, and `document.createElement('button')` to make the delete button.
* **What to use:** `yourElement.innerText = "Some text"` to put the user's task text inside the `<li>`.
* **What to use:** `yourElement.classList.add('class-name')` to give the delete button its CSS styles.

### Step 4: Adding Interactivity to the Task
Every new task needs to be able to cross itself off or delete itself. 
* **What to use:** `li.addEventListener('click', ...)`
* **What to use:** `li.classList.toggle('completed')` to turn the CSS strikethrough effect on and off.
* **What to use:** `li.remove()` inside the delete button's event listener to completely destroy the element. 
* *(Note: We use `event.stopPropagation()` on the delete button so clicking it doesn't accidentally trigger the strikethrough effect at the same time!)*

### Step 5: Putting it on the Screen
You built the elements in memory, now you have to physically attach them to the webpage.
* **What to use:** `parentElement.appendChild(childElement)`
* **Goal:** Attach the delete button inside the `<li>`, and then attach that finished `<li>` inside the main `<ul>` on the screen.

---
**Good luck! Once you master this, you will understand exactly why modern developers use frameworks like React to automate this process.**
