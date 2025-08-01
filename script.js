  document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('transaction-form');
            const transactionList = document.getElementById('transaction-list');
            const balanceElement = document.getElementById('balance');
            const incomeElement = document.getElementById('income-amount');
            const expenseElement = document.getElementById('expense-amount');
            
            let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
            
            function updateValues() {
                const amounts = transactions.map(transaction => transaction.amount);
                
                const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
                
                const income = amounts
                    .filter(item => item > 0)
                    .reduce((acc, item) => (acc += item), 0)
                    .toFixed(2);
                
                const expense = (
                    amounts
                        .filter(item => item < 0)
                        .reduce((acc, item) => (acc += item), 0) * -1
                ).toFixed(2);
                
                balanceElement.innerText = `$${total}`;
                incomeElement.innerText = `$${income}`;
                expenseElement.innerText = `$${expense}`;
                
                localStorage.setItem('transactions', JSON.stringify(transactions));
            }
            
            function addTransactionDOM(transaction) {
                const sign = transaction.amount < 0 ? '-' : '+';
                const item = document.createElement('li');
                item.classList.add('transaction', transaction.amount < 0 ? 'expense' : 'income');
                
                item.innerHTML = `
                    <span>${transaction.text}</span>
                    <span>${sign}$${Math.abs(transaction.amount).toFixed(2)}</span>
                    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">×</button>
                `;
                
                transactionList.appendChild(item);
            }
            
            function init() {
                transactionList.innerHTML = '';
                transactions.forEach(addTransactionDOM);
                updateValues();
            }
            
            function addTransaction(e) {
                e.preventDefault();
                
                const text = document.getElementById('description').value;
                const amount = +document.getElementById('amount').value;
                
                if (text.trim() === '' || amount === 0) {
                    alert('Please add a text and amount');
                    return;
                }
                
                const transaction = {
                    id: generateID(),
                    text,
                    amount
                };
                
                transactions.push(transaction);
                addTransactionDOM(transaction);
                updateValues();
                
                document.getElementById('description').value = '';
                document.getElementById('amount').value = '';
            }
            
            function generateID() {
                return Math.floor(Math.random() * 100000000);
            }
            
            window.removeTransaction = function(id) {
                transactions = transactions.filter(transaction => transaction.id !== id);
                init();
            };
            
            form.addEventListener('submit', addTransaction);
            
            init();
        });