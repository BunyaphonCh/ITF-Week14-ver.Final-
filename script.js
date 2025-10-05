let accountBalance = 0;
let cashBalance = 0;
let logCounter = 0;

function logMessage(message) {
    const logArea = document.getElementById('logArea');
    logCounter++;
    logArea.value = `${logCounter}, ${message}\n` + logArea.value;
}

function setInitialBalance() {
        const accountBalanceDisplay = document.getElementById('accountBalanceDisplay');
        const cashBalanceDisplay = document.getElementById('cashBalanceDisplay');

        const initialAccount = parseFloat(accountBalanceDisplay.value);
        const initialCash = parseFloat(cashBalanceDisplay.value);

        if (isNaN(initialAccount) || isNaN(initialCash) || initialAccount < 0 || initialCash < 0) {
            logMessage("Invalid initial balance values. Please enter positive numbers.");
            return;
        }

        accountBalance = initialAccount;
        cashBalance = initialCash;
        
        logMessage(`Current account balance: ${accountBalance}, Current cash balance: ${cashBalance}`);
    }


document.addEventListener('DOMContentLoaded', () => {

    const accountBalanceDisplay = document.getElementById('accountBalanceDisplay');
    const cashBalanceDisplay = document.getElementById('cashBalanceDisplay');
    // const changeBtn = document.getElementById('changeBtn')

    const operationType = document.getElementById('operationType');
    const operationAmount = document.getElementById('operationAmount');
    const proceedBtn = document.getElementById('proceedBtn');

    const convertInput = document.getElementById('convertInput');
    const convertOutput = document.getElementById('convertOutput');
    const currencySelect = document.getElementById('currencySelect');
    const convertBtn = document.getElementById('convertBtn');

    function updateBalanceDisplay() {
        accountBalanceDisplay.value = accountBalance;
        cashBalanceDisplay.value = cashBalance;
    }

    // function setInitialBalance() {
    //     const initialAccount = parseFloat(accountBalanceDisplay.value);
    //     const initialCash = parseFloat(cashBalanceDisplay.value);

    //     if (isNaN(initialAccount) || isNaN(initialCash) || initialAccount < 0 || initialCash < 0) {
    //         logMessage("Invalid initial balance values. Please enter positive")
    //         return;
    //     }

    //     accountBalance = initialAccount;
    //     cashBalance = initialCash;
        
    //     logMessage(`Current account balance: ${accountBalance}, Current cash balance: ${cashBalance}`);
    // }

    function handleBankOperation() {
        const amount = parseFloat(operationAmount.value);
        if (isNaN(amount) || amount <= 0) {
            logMessage("Invalid amount for operation. Please enter a positive number.");
            return;
        }

        const operation = operationType.value;
        let successful = false;

        if (operation === 'deposit') {
            if (amount > cashBalance) {
                logMessage(`Couldn't deposit entered balance. (Insufficient cash balance)`)
            } else {
                accountBalance += amount;
                cashBalance -= amount;
                successful = true;
            }
        } else if (operation == 'withdraw') {
            if (amount > accountBalance) {
                logMessage(`Couldn't withdraw entered balance. (Insufficient account balance)`);
            } else {
                accountBalance -= amount;
                cashBalance += amount;
                successful = true;
            }
        }

        if (successful) {
            updateBalanceDisplay();
            logMessage(`Current account balance: ${accountBalance}, Current cash balance: ${cashBalance}`);
        }

    }

    function handleCurrencyConversion() {
        const amount = parseFloat(convertInput.value);
        if (isNaN(amount) || amount < 0) {
            convertOutput.value = "Invalid input";
            return;
        }

        const fromCurrency = currencySelect.value;
        const rate = 35;

        let result = 0;
        if (fromCurrency === 'USD') {
            result = amount * rate;
        } else if (fromCurrency === 'THB') {
            result = amount / rate;
        }

        convertOutput.value = result.toFixed(2);
    }

    // changeBtn.addEventListener('click', setInitialBalance);
    proceedBtn.addEventListener('click', handleBankOperation);
    convertBtn.addEventListener('click', handleCurrencyConversion);
})