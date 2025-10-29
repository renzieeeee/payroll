document.addEventListener('DOMContentLoaded', () => {

    // Check if we are on the main (index) page
    const payrollForm = document.getElementById('payroll-form');
    if (payrollForm) {
        payrollForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // 1. Get values from the form
            const empId = document.getElementById('empId').value;
            const empName = document.getElementById('empName').value;
            const position = document.getElementById('position').value;
            const rate = document.getElementById('rate').value;
            const days = document.getElementById('days').value;

            // 2. Save values to localStorage
            localStorage.setItem('empId', empId);
            localStorage.setItem('empName', empName);
            localStorage.setItem('position', position);
            localStorage.setItem('rate', rate);
            localStorage.setItem('days', days);

            // 3. Redirect to the display page
            window.location.href = 'display.html';
        });
    }

    // Check if we are on the display page
    const displayContainer = document.getElementById('display-container');
    if (displayContainer) {
        // 1. Get values from localStorage
        const empId = localStorage.getItem('empId');
        const empName = localStorage.getItem('empName');
        const position = localStorage.getItem('position');
        const rate = parseFloat(localStorage.getItem('rate'));
        const days = parseFloat(localStorage.getItem('days'));

        // 2. Perform computations
        const grossPay = rate * days;
        const sss = grossPay * 0.05;
        const pagibig = grossPay * 0.03;
        const philhealth = grossPay * 0.02;
        const tax = grossPay * 0.05;
        const totalDeduction = sss + pagibig + philhealth + tax;
        const netPay = grossPay - totalDeduction;

        // 3. Display the results
        document.getElementById('out-id').textContent = empId;
        document.getElementById('out-name').textContent = empName;
        document.getElementById('out-position').textContent = position;
        document.getElementById('out-rate').textContent = rate.toFixed(2);
        document.getElementById('out-days').textContent = days;
        document.getElementById('out-gross').textContent = grossPay.toFixed(2);
        document.getElementById('out-sss').textContent = sss.toFixed(2);
        document.getElementById('out-pagibig').textContent = pagibig.toFixed(2);
        document.getElementById('out-philhealth').textContent = philhealth.toFixed(2);
        document.getElementById('out-tax').textContent = tax.toFixed(2);
        document.getElementById('out-total-deduction').textContent = totalDeduction.toFixed(2);
        document.getElementById('out-net').textContent = netPay.toFixed(2);
    }
});