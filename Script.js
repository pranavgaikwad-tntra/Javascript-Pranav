var form = document.getElementById('userForm');
var themeBtn = document.getElementById('themeBtn');
var display = document.getElementById('jsonDisplay');

var allData = [];

themeBtn.addEventListener('click', function() {
    document.body.classList.toggle('dark');
});

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    clearErrors();
    
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var age = document.getElementById('age').value;
    var dob = document.getElementById('dob').value;
    var gender = getGender();
    var hobbies = getHobbies();
    var country = document.getElementById('country').value;
    var ok = true;

    if (name === '') {
        showError('nameError', 'Name is required.');
        ok = false;
    } else if (name.length < 2) {
        showError('nameError', 'Name must be at least 2 characters.');
        ok = false;
    } else if (name.length > 50) {
        showError('nameError', 'Name must not exceed 50 characters.');
        ok = false;
    } 
    if (email === '') {
        showError('emailError', 'Email is required.');
        ok = false;
    } else if (!checkEmail(email)) {
        showError('emailError', 'Please enter a valid email address.');
        ok = false;
    } else if (isDuplicate(email)) {
        showError('emailError', 'This email is already submitted.');
        ok = false;
    }
    if (age === '') {
        showError('ageError', 'Age is required.');
        ok = false;
    } else if (age < 1 || age > 120) {
        showError('ageError', 'Age must be between 1 and 120.');
        ok = false;
    }
    if (dob === '') {
        showError('dobError', 'Date of Birth is required.');
        ok = false;
    } else if (checkFuture(dob)) {
        showError('dobError', 'Date of Birth cannot be in the future.');
        ok = false;
    }
    if (gender === '') {
        showError('genderError', 'Please select your gender.');
        ok = false;
    }
    if (hobbies.length === 0) {
        showError('hobbiesError', 'Please select at least one hobby.');
        ok = false;
    }
    if (country === '') {
        showError('countryError', 'Please select a country.');
        ok = false;
    }
    if (ok) {
        var data = {
            name: name,
            email: email,
            age: parseInt(age),
            dateOfBirth: dob,
            gender: gender,
            hobbies: hobbies,
            country: country
        };
        allData.push(data);
        
        var json = JSON.stringify(data, null, 2);
        showJSON(json);
        form.reset();
    }
});

function getGender() {
    var radios = document.getElementsByName('gender');
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            return radios[i].value;
        }
    }
    return '';
}
function getHobbies() {
    var boxes = document.getElementsByName('hobbies');
    var list = [];
    for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].checked) {
            list.push(boxes[i].value);
        }
    }
    return list;
}

function checkEmail(email) {
    var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

function checkFuture(date) {
    var today = new Date();
    var input = new Date(date);
    return input > today;
}

function isDuplicate(email) {
    for (var i = 0; i < allData.length; i++) {
        if (allData[i].email === email) {
            return true;
        }
    }
    return false;
}

function showError(id, msg) {
    document.getElementById(id).textContent = msg;
}

function clearErrors() {
    var errors = document.getElementsByClassName('error');
    for (var i = 0; i < errors.length; i++) {
        errors[i].textContent = '';
    }
}

function showJSON(json) {
    var box = document.createElement('div');
    box.className = 'json-entry';
    box.textContent = json;
    display.appendChild(box);
}