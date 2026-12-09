
// GET THE FORM
const helpForm = document.getElementById("helpForm");


// SUBMIT HELP REQUEST
helpForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const location = document.getElementById("location").value.trim();
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    const request = {
        name: name,
        location: location,
        category: category,
        description: description
    };

    let requests = JSON.parse(localStorage.getItem("helpRequests")) || [];

    requests.push(request);

    localStorage.setItem("helpRequests", JSON.stringify(requests));

    alert("Your help request has been submitted!");

    helpForm.reset();

    displayRequests();

});


// DISPLAY HELP REQUESTS
function displayRequests(searchText = "") {

    let requests = JSON.parse(localStorage.getItem("helpRequests")) || [];

    const container = document.getElementById("requestsContainer");

    container.innerHTML = "";

    let filteredRequests = requests.filter(function(request) {

        return (
            request.category.toLowerCase().includes(searchText.toLowerCase()) ||
            request.location.toLowerCase().includes(searchText.toLowerCase())
        );

    });

    if (filteredRequests.length === 0) {

        container.textContent = "No help requests found.";

        return;

    }

    filteredRequests.forEach(function(request) {

        const card = document.createElement("div");

        card.classList.add("request-card");

        const heading = document.createElement("h3");
        heading.textContent = request.category;

        const name = document.createElement("p");
        name.textContent = "Name: " + request.name;

        const location = document.createElement("p");
        location.textContent = "Location: " + request.location;

        const description = document.createElement("p");
        description.textContent = request.description;

        card.appendChild(heading);
        card.appendChild(name);
        card.appendChild(location);
        card.appendChild(description);

        container.appendChild(card);

    });

}


// SEARCH HELP REQUESTS
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {

    displayRequests(searchInput.value);

});


// FILTER BY CATEGORY
function filterCategory(category) {

    searchInput.value = category;

    displayRequests(category);

    document.getElementById("requests-section").scrollIntoView({
        behavior: "smooth"
    });

}


// SHOW REQUESTS WHEN PAGE LOADS
displayRequests();
