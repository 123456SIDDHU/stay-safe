// Load saved contacts when app opens
window.onload = function () {
    displayContacts();
};

// 📍 LIVE LOCATION
function shareLocation() {

    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position){

            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            let mapURL =
            `https://www.google.com/maps?q=${lat},${lon}`;

            window.open(mapURL,"_blank");
        },

        function(){
            alert("Location permission denied");
        }

    );
}

// 🚨 SEND SOS
function sendSOS() {

    let contacts =
    JSON.parse(localStorage.getItem("contacts")) || [];

    if (contacts.length === 0) {
        alert("Please add trusted contacts first.");
        return;
    }

    if (!navigator.geolocation) {
        alert("Geolocation not supported");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        function(position){

            let lat = position.coords.latitude;
            let lon = position.coords.longitude;

            let message =
`🚨 EMERGENCY ALERT!
I need help.

My Live Location:
https://www.google.com/maps?q=${lat},${lon}`;

            contacts.forEach(function(num){

                let whatsappURL =
`https://wa.me/${num}?text=${encodeURIComponent(message)}`;

                window.open(
                    whatsappURL,
                    "_blank"
                );

            });

        },

        function(){
            alert("Location permission denied");
        }

    );
}

// 👥 ADD CONTACT
function addContact() {

    let input =
    document.getElementById("contact");

    let number =
    input.value.trim();

    if (!/^[0-9]{10,13}$/.test(number)) {

        alert("Enter valid phone number");

        return;
    }

    let contacts =
    JSON.parse(
        localStorage.getItem("contacts")
    ) || [];

    if (contacts.includes(number)) {

        alert("Contact already exists");

        return;
    }

    contacts.push(number);

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    input.value = "";

    displayContacts();
}

// ❌ REMOVE CONTACT
function removeContact(index) {

    let contacts =
    JSON.parse(localStorage.getItem("contacts")) || [];

    contacts.splice(index,1);

    localStorage.setItem(
        "contacts",
        JSON.stringify(contacts)
    );

    displayContacts();
}

// 📋 DISPLAY CONTACTS
function displayContacts() {

    let list =
    document.getElementById("contactList");

    let contacts =
    JSON.parse(localStorage.getItem("contacts")) || [];

    list.innerHTML = "";

    contacts.forEach(function(c,index){

        let li =
        document.createElement("li");

        li.innerHTML = `
            ${c}
            <button onclick="removeContact(${index})">
            ❌
            </button>
        `;

        list.appendChild(li);

    });
}