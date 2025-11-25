let sUserName, nameError, login, mainScreen, loginBtn;

function validateData() {
	sUserName = document.getElementById("name").value;
	nameError = document.getElementById("message");
	login = document.getElementById("loginScreen");
	mainScreen = document.getElementById("mainScreen");
	loginBtn = document.getElementById("btn-login");
	
	// NOT = 0, false, "", null, undefined -> true
	if (sUserName.length > 2) {
		loginBtn.disabled = false;
	} else {
		loginBtn.disabled = true;
	}
	
}
function authenticate() {
		nameError.innerHTML = "Hello " +sUserName+ ", you are authenticated!";
		login.style.display = "none";
		mainScreen.style.display = "block";
}

function logout() {
	document.getElementById("name").value = "";
	login.style.display = "block";
	mainScreen.style.display = "none";
	loginBtn.disabled = true;
}
