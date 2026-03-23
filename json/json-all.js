function fetchData() {
  fetch("https://jsonplaceholder.typicode.com/posts")
    .then((result) => result.json())
    .then((data) => loadData(data));
}

function loadData(users) {
  const postContainer = document.getElementById("append");
  for (const user of users) {
    const container = document.createElement("div");
    console.log(user);
    container.classList.add("post");
    container.innerHTML = `<h4>User-:${user.id}</h4>
    <h5>User-Title :${user.title}</h5>
    <p>User-body: ${user.body}</p>`;
    postContainer.appendChild(container);
  }
}

function createSource() {
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      title: "foo",
      body: "bar",
      userId: 1,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

function updatingSource() {
  fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PUT",
    body: JSON.stringify({
      id: 1,
      title: "foo",
      body: "bar",
      userId: 1,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

function patchSource() {
  fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "PATCH",
    body: JSON.stringify({
      title: "foo",
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));
}

function deletingSource() {
  fetch("https://jsonplaceholder.typicode.com/posts/1", {
    method: "DELETE",
  });
}
