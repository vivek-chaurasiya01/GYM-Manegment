
        function validateForm(event) {
            event.preventDefault();
            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let phone = document.getElementById("phone").value.trim();
            let errorMessage = document.getElementById("error-message");
            let successMessage = document.getElementById("success-message");
            
            if (!name || !email || !phone) {
                errorMessage.innerText = "All fields are required!";
                errorMessage.style.display = "block";
                successMessage.style.display = "none";
                return;
            }
            
            if (!/^[a-zA-Z ]+$/.test(name)) {
                errorMessage.innerText = "Name should contain only letters!";
                errorMessage.style.display = "block";
                successMessage.style.display = "none";
                return;
            }
            
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errorMessage.innerText = "Enter a valid email address!";
                errorMessage.style.display = "block";
                successMessage.style.display = "none";
                return;
            }
            
            if (!/^[0-9]{10}$/.test(phone)) {
                errorMessage.innerText = "Phone number must be exactly 10 digits!";
                errorMessage.style.display = "block";
                successMessage.style.display = "none";
                return;
            }
            
            errorMessage.style.display = "none";
            successMessage.style.display = "block";
            
            setTimeout(() => {
                window.location.href = "home.html";
            }, 2000);
        }
 