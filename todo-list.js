let todoArray = [];

function addTodo() {
  const inputElement = document.querySelector('.js-todo-input');
  todoArray.push(inputElement.value);
  inputElement.value = '';
  console.log(todoArray)
;};

function handleOnKeyDown(event) {
  if (event.key === 'Enter')
    addTodo();
}