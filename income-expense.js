
let totalIncome = 0;
let totalExpenses = 0;

const incomeForm = document.getElementById("incomeForm");
const expenseForm = document.getElementById("expenseForm");

incomeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("incomeName").value;
    let amount = Number(document.getElementById("incomeAmount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid income amount");
        return;
    }

    totalIncome += amount;

    addTransaction("Income", name, amount);
    updateSummary();
    incomeForm.reset();
});

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("expenseName").value;
    let amount = Number(document.getElementById("expenseAmount").value);

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid expense amount");
        return;
    }

    totalExpenses += amount;

    addTransaction("Expense", name, amount);
    updateSummary();
    expenseForm.reset();
});

function addTransaction(type, name, amount) {
    const item = document.createElement("li");

    item.textContent =
        type + " - " + name + " - ₹" + amount.toFixed(2);

    document.getElementById("transactionList")
        .appendChild(item);
}

function updateSummary() {
    document.getElementById("incomeTotal").textContent =
        totalIncome.toFixed(2);

    document.getElementById("expenseTotal").textContent =
        totalExpenses.toFixed(2);

    document.getElementById("balance").textContent =
        (totalIncome - totalExpenses).toFixed(2);
}
