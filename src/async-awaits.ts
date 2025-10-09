async function fetchUsers() {
    //fetch data from an API

    try {
   const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const user = await response.json();

        console.log(users);
        

    } catch (e) {
        console.error(e);
        
    } finally {
        console.log("finally")
    }
}

fetchUsers();

fetch("")