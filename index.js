<script>
function handleLogin(e) {
    e.preventDefault();

    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if(user.trim() === "" || pass.trim() === "") {
        alert("Please fill all fields ⚠️");
    } 
    else {
        alert("Login Successful 🚀");
    }
}
</script> 
