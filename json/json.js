function loadData() {
  fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then((res) => res.json())
    .then((datum) => runData(datum));
}

function runData(dataum) {
  console.log(dataum);
}
