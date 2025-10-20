const todoList = JSON.parse(localStorage.getItem('todoList')) ||  [];

updateTodoList();

function addTodo() {
  // get the input element
  const inputElement = document.querySelector('.js-todo-input');

  // get the todo name from the input
  const todoName = inputElement.value;

  // add the todo to the list
  todoList.push(todoName);

  // update local storage
  localStorage.setItem('todoList', JSON.stringify(todoList));

  // reset input
  inputElement.value = '';
  
  updateTodoList();
;};

function handleOnKeyDown(event) {
  if (event.key === 'Enter')
    addTodo();
}

function updateTodoList() {
  const todoListElement = document.querySelector('.js-todo-list');
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const todo = todoList[i];
    const html = `
      <p>
        ${todo} 
        <button onclick = "
          todoList.splice(${i}, 1);
          updateTodoList();
        ">Delete</button>
      </p>
    `;

    todoListHTML += html;
  }

  todoListElement.innerHTML = todoListHTML;
}