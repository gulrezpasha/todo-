const API_URL = "https://crudcrud.com/api/dc42149dc3e746888865ca38f4cd7ca0/todos";
const form = document.querySelector('form');
const completedList = document.getElementById('completed-tasks');

window.addEventListener("DOMContentLoaded", () => {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            data.forEach(todo => displayTodo(todo));
        })
        .catch(err => console.error("Fetch error:", err));
});


form.addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('todo_input').value;
    const desc = document.getElementById('todo_desc').value;


    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, desc })
    })
    .then(res => res.json())
    .then(todo => displayTodo(todo)) 
    .catch(err => console.error("POST error:", err));

    form.reset();


})

function displayTodo(todo){
    const todoitem = document.createElement('div');
    
    todoitem.className = "flex items-center gap-3 border border-gray-400 rounded px-4 py-2 mt-3 bg-gray-50 shadow-sm w-fit";
    
    todoitem.innerHTML = `<p><strong>${todo.name}</strong>: ${todo.desc}</p>
    <button class="Done">✔</button>
    <button class="Delete">❌</button>
    `;
    
    const doneButton = todoitem.querySelector('.Done');
    doneButton.addEventListener('click', function () {
        todoitem.classList.add('opacity-70');
        todoitem.querySelector('p').classList.add('line-through', 'text-gray-500');
        doneButton.classList.remove('bg-green-500', 'hover:bg-green-600');
        doneButton.classList.add('bg-gray-400', 'cursor-not-allowed', 'opacity-50');
        doneButton.disabled = true;
    
        completedList.appendChild(todoitem);
    })
    
   todoitem.querySelector('.Delete').addEventListener('click', function () {
        fetch(`${API_URL}/${todo._id}`, { method: "DELETE" }) 
            .then(() => todoitem.remove())
            .catch(err => console.error("DELETE error:", err));
    });
    
    document.getElementById('todo-list').appendChild(todoitem);
    
    document.getElementById('todo_input').value = '';
    document.getElementById('todo_desc').value = '';

}