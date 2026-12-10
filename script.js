
// Get HTML elements
const form = document.getElementById("transactionForm");

const incomeDisplay = document.getElementById("income");
const expenseDisplay = document.getElementById("expense");
const balanceDisplay = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");

// Load previously saved transactions
let transactions = [];

try {
    transactions = JSON.parse(
        localStorage.getItem("fintrackTransactions") || "[]"
    );

    if (!Array.isArray(transactions)) {
        transactions = [];
    }
} catch (error) {
    transactions = [];
}

// Format amount in Indian Rupees
function formatAmount(amount) {
    return "₹" + amount.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Save transactions in browser storage
function saveTransactions() {
    localStorage.setItem(
        "fintrackTransactions",
        JSON.stringify(transactions)
    );
}

// Update dashboard totals
function updateDashboard() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }

    });

    const balance = totalIncome - totalExpense;

    incomeDisplay.textContent = formatAmount(totalIncome);
    expenseDisplay.textContent = formatAmount(totalExpense);
    balanceDisplay.textContent = formatAmount(balance);
}

// Display transaction history
function displayTransactions() {

    transactionList.replaceChildren();

    if (transactions.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No transactions added yet.";
        cell.style.textAlign = "center";

        row.appendChild(cell);
        transactionList.appendChild(row);
        return;
    }

    transactions.forEach(function(transaction) {

        const row = document.createElement("tr");

        const titleCell = document.createElement("td");
        titleCell.textContent = transaction.title;

        const categoryCell = document.createElement("td");
        categoryCell.textContent = transaction.category;

        const dateCell = document.createElement("td");
        dateCell.textContent = transaction.date;

        const typeCell = document.createElement("td");
        typeCell.textContent = transaction.type;
        typeCell.className =
            transaction.type === "income"
                ? "income-text"
                : "expense-text";

        const amountCell = document.createElement("td");
        amountCell.textContent = formatAmount(transaction.amount);
        amountCell.className = typeCell.className;

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        actionCell.appendChild(deleteButton);

        row.append(
            titleCell,
            categoryCell,
            dateCell,
            typeCell,
            amountCell,
            actionCell
        );

        transactionList.appendChild(row);

    });

}

// Add a new transaction
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("title").value.trim();

    const amount = Number(
        document.getElementById("amount").value
    );

    const type = document.getElementById("type").value;

    const category = document.getElementById("category").value;

    const date = document.getElementById("date").value;

    if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
        alert("Please enter valid transaction details.");
        return;
    }

    const transaction = {
        id: Date.now(),
        title: title,
        amount: amount,
        type: type,
        category: category,
        date: date
    };

    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateDashboard();

    form.reset();

    alert("Transaction added successfully!");

});

// Delete a transaction
function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    saveTransactions();

    displayTransactions();

    updateDashboard();

}

// Initialize application
document.getElementById("date").value =
    new Date().toLocaleDateString("en-CA");

displayTransactions();
updateDashboard();
