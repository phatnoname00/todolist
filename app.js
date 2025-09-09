let input =  document.querySelector('input')
let button =  document.querySelector('button')
let form =  document.querySelector('form')
let todos =  document.querySelector('.todos')

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let val = input.value.trim()
    if (val) {
        addTodoElement({
            text: val,
        })
        saveTodoList();
    }
    input.value = ''
})

function addTodoElement(todo){

    var li = document.createElement('li')
    li.innerHTML= `
        <span>${todo.text}</span>
        <i class="fa-solid fa-trash-can"></i>
    `
    if (todo.status === 'completed'){
        li.setAttribute('class', 'completed')
    }
    li.addEventListener('click', function(){
        // this.setAttribute('class', 'completed')
        this.classList.toggle('completed')
    })
    li.querySelector('i').addEventListener('click', function(){
        this.parentNode.remove()
        saveTodoList();
    })
    todos.appendChild(li)
}

function saveTodoList(){
    let todoList=  document.querySelectorAll('li')
    let todoStorage= []
    todoList.forEach(function(item){
        let text = item.querySelector('span').innerText
        let status = item.querySelector('span').getAttribute('class')

       todoStorage.push({
        text,
        status
       })
    })
    localStorage.setItem('todoList', JSON.stringify(todoStorage))
    console.log(localStorage.getItem('todoList'))
}

function init(){
    let data = JSON.parse(localStorage.getItem('todoList')); 
    data.forEach(function(item){
        addTodoElement(item)
    })
}
init()