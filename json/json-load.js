fetch("https://jsonplaceholder.typicode.com/posts")
  .then((res) => res.json())
  .then((data) => userFunction(data));

function userFunction(user) {
  const ul = document.getElementById("json-div");
  for (const person of user) {
    console.log(person);

    const li = document.createElement("li");
    li.innerText = person.id;
    ul.appendChild(li);
  }
}
