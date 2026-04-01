// Density values for lb/in3 (Imperial) and kg/mm3 (Metric)
const densities = {
    steel: { inches: 0.284, mm: 0.00000785 },
    aluminum: { inches: 0.098, mm: 0.0000027 },
    stainless: { inches: 0.289, mm: 0.0000080 },
    copper: { inches: 0.324, mm: 0.00000896 }
};

function updateLabels() {
    const unit = document.getElementById('unitType').value;
    const labels = document.querySelectorAll('.unit-label');
    const weightLabel = document.getElementById('weight-unit');

    // Update the text in the UI based on selection
    labels.forEach(label => {
        label.innerText = unit;
    });
    weightLabel.innerText = (unit === 'inches') ? 'lbs' : 'kg';
}

function calculateWeight() {
    const length = parseFloat(document.getElementById('length').value);
    const width = parseFloat(document.getElementById('width').value);
    const height = parseFloat(document.getElementById('height').value);
    const unit = document.getElementById('unitType').value;
    const metal = document.getElementById('metalType').value;

    if (length && width && height) {
        // Get the correct density based on metal AND unit
        const density = densities[metal][unit];
        
        const weight = length * width * height * density;

        // Display result (using 3 decimals for Metric since kg/mm is small)
        const precision = (unit === 'mm') ? 3 : 2;
        document.getElementById('result').innerText = weight.toFixed(precision);
    } else {
        alert("Please fill in all dimensions");
    }
}