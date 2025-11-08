const userInput = document.getElementById('user-input');
        const checkBtn = document.getElementById('check-btn');
        const clearBtn = document.getElementById('clear-btn');
        const resultsDiv = document.getElementById('results-div');

        const clearResults = () => {
            userInput.value = '';
            resultsDiv.textContent = '';
            resultsDiv.className = 'min-h-12 flex items-center justify-center p-3 text-lg font-semibold rounded-lg transition-all duration-300';
        };

        clearBtn.addEventListener('click', clearResults);

        const isValidUsPhone = (str) => {
            const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;
            return phoneRegex.test(str);
        };

        const checkNumber = () => {
            const number = userInput.value.trim();
            resultsDiv.textContent = '';
            
   if (!number) {
    alert('Please provide a phone number');
    resultsDiv.className = 'min-h-12 flex items-center justify-center p-3 text-lg font-semibold rounded-lg transition-all duration-300 bg-red-100 text-red-700';
    resultsDiv.textContent = 'Please provide a phone number.';
    return;
}

            const isValid = isValidUsPhone(number);
            
            let message = "";
            let bgColor = "";
            let textColor = "";

            if (isValid) {
                message = `Valid US number: ${number}`;
                bgColor = "bg-green-100";
                textColor = "text-green-800";
            } else {
                message = `Invalid US number: ${number}`;
                bgColor = "bg-red-100";
                textColor = "text-red-800";
            }

            resultsDiv.className = `min-h-12 flex items-center justify-center p-3 text-lg font-semibold rounded-lg transition-all duration-300 ${bgColor} ${textColor}`;
            resultsDiv.textContent = message;
        };

        checkBtn.addEventListener('click', checkNumber);

        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                checkNumber();
            }
        });