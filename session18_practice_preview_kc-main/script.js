const contactForm = document.getElementById("contact-form");
const contactName = document.getElementById("contact-name");
const contactPhone = document.getElementById("contact-phone");
const contactEmail = document.getElementById("contact-email");
const addBtn = document.getElementById("addBtn");
const contactTbody = document.getElementById("contact-tbody");

let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let idCounter = contacts.length > 0
    ? Math.max(...contacts.map(c => c.id)) + 1
    : 1;
let editingID = null;

function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validatePhone(phone) {
    const regex = /^(0|\+84)[0-9]{9,10}$/;
    return regex.test(phone);
}

function saveToLocalStorage() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

function renderContacts() {
    contactTbody.innerHTML = ``;
    contacts.forEach((contact, index) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
                <td>${index + 1}</td>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>
                  <div class="action-buttons">
                    <button class="btn-edit" onclick = "editContact(${contact.id})">Sửa</button>
                    <button class="btn-delete" onclick = "delContact(${contact.id})">Xóa</button>
                  </div>
                </td>
        `
        contactTbody.appendChild(tr);
    });
}

function validateInfor() {
    let name = contactName.value.trim();
    let phone = contactPhone.value.trim();
    let email = contactEmail.value.trim();


    if (!name) {
        alert("Không được để trống");
        return;
    } else if (name.length < 2) {
        alert("Họ tên phải có ít nhất 2 ký tự!");
        return;
    }

    if (!phone) {
        alert("Số điện thoại không được để trống");
        return;
    } else if (!validatePhone(phone)) {
        alert(`Số điện thoại không hợp lệ! Vui lòng nhập số điện thoại 10 chữ số (bắt đầu bằng 0) hoặc định dạng quốc tế (+84...)`);
        return;
    }

    if (!email) {
        alert("Email không được để trống!");
        return;
    } else if (!validateEmail(email)) {
        alert("Email không hợp lệ!");
        return;
    } 
    

    return { name, phone, email };
}

function addContact() {

    const data = validateInfor();
    if (!data) return;

    if (editingID == null) {
        const newContact = {
            id: idCounter++,
            name: data.name,
            phone: data.phone,
            email: data.email,
        };
        contacts.push(newContact);
    } else {
        updateContact(editingID);
    }

    resetForm();
    renderContacts();
    saveToLocalStorage();

}

function delContact(id) {
    let contact = contacts.find(c => c.id === id);
    if (!contact) return;

    let confirmDel = confirm("Bạn có chắn chắn muốn xóa ko ?")
    if (confirmDel) {
        contacts = contacts.filter(c => c.id !== id);
        saveToLocalStorage();
        renderContacts();
    }

}

function resetForm() {
    contactForm.reset();
    addBtn.textContent = "Thêm";
    editingID = null;
}

function editContact(id) {
    let contact = contacts.find(c => c.id === id)
    if (!contact) return;

    contactName.value = contact.name;
    contactPhone.value = contact.phone;
    contactEmail.value = contact.email;

    addBtn.textContent = "Cập Nhật";

    editingID = id;

}

function updateContact(id) {
    let contact = contacts.find(c => c.id === id)
    if (!contact) return;

    const data = validateInfor();

    contact.name = data.name;
    contact.phone = data.phone;
    contact.email = data.email;

    alert("Cập nhật liên hệ thành công!");

    editingID = null;
}

function init() {
    renderContacts();
    addBtn.addEventListener("click", e => {
        e.preventDefault();
        addContact();
    });
}

init();