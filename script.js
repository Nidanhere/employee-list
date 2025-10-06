let count = 0;

function addEmployee() {
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const countElement = document.getElementById("count");

  if (!name) {
    alert("Please enter a name.");
    return;
  }

  if (phone.length !== 10 || isNaN(phone)) {
    alert("Please enter a valid 10-digit phone number.");
    return;
  }

  count++;
  countElement.textContent = count;

  const div = document.createElement("div");
  div.className =
    "glass card-hover p-5 rounded-xl border border-gray-700 shadow-md transition-all duration-300";

  div.innerHTML = `
    <div class="flex justify-between items-center border-b border-gray-600 pb-2 mb-3">
      <h3 class="text-lg font-semibold text-amber-400">Employee</h3>
      <div class="flex gap-3 text-lg">
        <i onclick="editEmp(this)" class="ri-pencil-fill cursor-pointer text-blue-400 hover:text-blue-300 transition"></i>
        <i onclick="deleteEmp(this)" class="ri-delete-bin-6-fill cursor-pointer text-red-500 hover:text-red-400 transition"></i>
      </div>
    </div>
    <p class="font-semibold">Name: <span class="font-normal">${name}</span></p>
    <p class="font-semibold mt-2">Phone: <span class="font-normal">${phone}</span></p>
  `;

  document.getElementById("employees").appendChild(div);

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";

  alert(`${name} has been added successfully.`);
}

function deleteEmp(emp) {
  emp.closest("div.glass").remove();
  count = Math.max(0, count - 1);
  document.getElementById("count").textContent = count;
}

function editEmp(emp) {
  const main = emp.closest("div.glass");
  const nameElement = main.querySelectorAll("span")[0];
  const phoneElement = main.querySelectorAll("span")[1];

  const oldName = nameElement.textContent.trim();
  const oldPhone = phoneElement.textContent.trim();

  const newName = prompt("Edit Employee Name:", oldName);
  const newPhone = prompt("Edit Employee Phone Number:", oldPhone);

  if (newName && newName.trim() !== "") {
    nameElement.textContent = newName.trim();
  }

  if (newPhone && newPhone.trim() !== "") {
    if (newPhone.length === 10 && !isNaN(newPhone)) {
      phoneElement.textContent = newPhone.trim();
      alert("Employee details updated successfully.");
    } else {
      alert("Please enter a valid 10-digit phone number.");
    }
  }
}
