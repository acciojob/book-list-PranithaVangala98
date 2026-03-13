//your JS code here. If required.
document.getElementById("book-form").addEventListener("submit", function(e){

e.preventDefault();

const title = document.getElementById("title").value;
const author = document.getElementById("author").value;
const isbn = document.getElementById("isbn").value;

const bookList = document.getElementById("book-list");

const row = document.createElement("tr");

row.innerHTML = `
<td>${title}</td>
<td>${author}</td>
<td>${isbn}</td>
<td><a href="#" class="btn btn-danger btn-sm delete">X</a></td>
`;

bookList.appendChild(row);

// Clear inputs
document.getElementById("title").value = "";
document.getElementById("author").value = "";
document.getElementById("isbn").value = "";

});


// Delete book
document.getElementById("book-list").addEventListener("click", function(e){

if(e.target.classList.contains("delete")){
e.target.parentElement.parentElement.remove();
}

});