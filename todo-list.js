const todoList = JSON.parse(localStorage.getItem('todoList')) || [];

updateTodoList();

function addTodo() {
  // get the input elements
  const inputElement = document.querySelector('.js-todo-input');
  const dateInputElement = document.querySelector('.js-date-input');

  // get the todo name from the input
  const todoName = inputElement.value;

  // get the due date for the the todo
  const dueDate = dateInputElement.value;

  // create the todo object
  const todo = {
    name: todoName, 
    dueDate: dueDate
  };
  
  // add the todo to the list
  todoList.push(todo);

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
    const todoObject = todoList[i];
    const { name } = todoObject;
    const { dueDate } = todoObject;
    const html = `
      <p>
        ${name} ${dueDate} 
        <button onclick = "
          todoList.splice(${i}, 1);
          updateTodoList();
          localStorage.setItem('todoList', JSON.stringify(todoList));
        ">Delete</button>
      </p>
    `;

    todoListHTML += html;
  }

  todoListElement.innerHTML = todoListHTML;
}