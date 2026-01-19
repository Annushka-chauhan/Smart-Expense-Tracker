const addButton = document.querySelector("#addBtn");
const titleInput = document.querySelector("#titleInput");
const amountInput = document.querySelector("#amountInput");
const typeSelect = document.querySelector("#typeSelect");
const expenseList = document.querySelector("#expenseList");
const balance = document.querySelector("#balance");

const expenses = [];

// Load from localStorage
const storedExpenses = JSON.parse(localStorage.getItem("expenses"));
if (storedExpenses) {
  expenses.push(...storedExpenses);
  renderExpenses();
  calculateBalance();
}

function saveToLocalStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Render expenses
function renderExpenses() {
  expenseList.innerHTML = "";

  expenses.forEach(function (expense, index) {
    const li = document.createElement("li");
    li.classList.add(expense.type);

    li.innerText = `${expense.title} - ₹${expense.amount}`;

    // Edit Button
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.addEventListener("click", function () {
      titleInput.value = expense.title;
      amountInput.value = expense.amount;
      typeSelect.value = expense.type;

      expenses.splice(index, 1);
      renderExpenses();
      calculateBalance();
      saveToLocalStorage();
    });

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.addEventListener("click", function () {
      expenses.splice(index, 1);
      renderExpenses();
      calculateBalance();
      saveToLocalStorage();
    });

    li.appendChild(editBtn);
    li.appendChild(deleteBtn);
    expenseList.appendChild(li);
  });
}

// Calculate balance
function calculateBalance() {
  let income = 0;
  let expense = 0;

  expenses.forEach(function (item) {
    if (item.type === "income") {
      income += Number(item.amount);
    } else {
      expense += Number(item.amount);
    }
  });

  balance.innerText = income - expense;
}

// Add expense
addButton.addEventListener("click", function () {
  const title = titleInput.value;
  const amount = amountInput.value;
  const type = typeSelect.value;

  if (title === "" || amount === "") {
    alert("Please enter title and amount");
    return;
  }

  expenses.push({ title, amount, type });

  renderExpenses();
  calculateBalance();
  saveToLocalStorage();

  titleInput.value = "";
  amountInput.value = "";
});
