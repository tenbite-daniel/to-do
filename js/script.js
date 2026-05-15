function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.innerHTML = `<input type="checkbox" onchange="this.parentElement.classList.toggle('done', this.checked)">
    <span>${text}</span>
    <button class="delete" onclick="this.parentElement.remove()">✕</button>`;

  document.getElementById('taskList').appendChild(li);
  input.value = '';
  input.focus();
}

document.getElementById('taskInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') addTask();
});
