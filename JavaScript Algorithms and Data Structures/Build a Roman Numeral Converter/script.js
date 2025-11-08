const numberInput = document.getElementById('number');
        const convertBtn = document.getElementById('convert-btn');
        const outputDiv = document.getElementById('output');

        const romanMap = [
            { value: 1000, numeral: 'M' },
            { value: 900, numeral: 'CM' },
            { value: 500, numeral: 'D' },
            { value: 400, numeral: 'CD' },
            { value: 100, numeral: 'C' },
            { value: 90, numeral: 'XC' },
            { value: 50, numeral: 'L' },
            { value: 40, numeral: 'XL' },
            { value: 10, numeral: 'X' },
            { value: 9, numeral: 'IX' },
            { value: 5, numeral: 'V' },
            { value: 4, numeral: 'IV' },
            { value: 1, numeral: 'I' }
        ];

        const convertToRoman = (num) => {
            let result = '';
            let workingNum = num;

            for (let i = 0; i < romanMap.length; i++) {
                const { value, numeral } = romanMap[i];
                
                while (workingNum >= value) {
                    result += numeral;
                    workingNum -= value;
                }
            }
            return result;
        };

        const handleClick = () => {
            const inputValue = numberInput.value;
            const num = parseInt(inputValue, 10);
            
            outputDiv.classList.remove('bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700', 'font-bold');
            outputDiv.classList.add('bg-gray-100', 'text-gray-800', 'font-mono');

            if (inputValue === "" || isNaN(num)) {
                outputDiv.innerHTML = "Please enter a valid number";
                outputDiv.classList.replace('bg-gray-100', 'bg-red-100');
                outputDiv.classList.replace('text-gray-800', 'text-red-700');
                return;
            }

            if (num < 1) {
                outputDiv.innerHTML = "Please enter a number greater than or equal to 1";
                outputDiv.classList.replace('bg-gray-100', 'bg-red-100');
                outputDiv.classList.replace('text-gray-800', 'text-red-700');
                return;
            }

            if (num >= 4000) {
                outputDiv.innerHTML = "Please enter a number less than or equal to 3999";
                outputDiv.classList.replace('bg-gray-100', 'bg-red-100');
                outputDiv.classList.replace('text-gray-800', 'text-red-700');
                return;
            }

            const roman = convertToRoman(num);
            outputDiv.innerHTML = roman;
            outputDiv.classList.replace('bg-gray-100', 'bg-green-100');
            outputDiv.classList.replace('text-gray-800', 'text-green-700');
            outputDiv.classList.add('font-bold', 'text-2xl');
        };

        convertBtn.addEventListener('click', handleClick);

        numberInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                handleClick();
            }
        });

        outputDiv.innerHTML = "Ready for conversion...";