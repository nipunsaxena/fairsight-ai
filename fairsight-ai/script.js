document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('csvFile');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileNameDisplay = document.getElementById('fileName');
    const analyzeBtn = document.getElementById('analyzeBtn');
    
    const loading = document.getElementById('loading');
    const errorBox = document.getElementById('errorBox');
    const results = document.getElementById('results');
    
    const biasScoreEl = document.getElementById('biasScore');
    const maleAvgEl = document.getElementById('maleAvg');
    const femaleAvgEl = document.getElementById('femaleAvg');
    const explanationText = document.getElementById('explanationText');
    
    let chartInstance = null;

    uploadBtn.addEventListener('click', () => {
        fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            const file = e.target.files[0];
            if (file.name.endsWith('.csv')) {
                fileNameDisplay.textContent = file.name;
                fileNameDisplay.style.color = '#fff';
                analyzeBtn.disabled = false;
                errorBox.classList.add('hidden');
            } else {
                fileNameDisplay.textContent = 'Please select a valid CSV file.';
                fileNameDisplay.style.color = '#EF4444';
                analyzeBtn.disabled = true;
            }
        } else {
            fileNameDisplay.textContent = 'No file selected';
            analyzeBtn.disabled = true;
        }
    });

    analyzeBtn.addEventListener('click', async () => {
        const file = fileInput.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        // UI State Updates
        results.classList.add('hidden');
        errorBox.classList.add('hidden');
        loading.classList.remove('hidden');
        analyzeBtn.disabled = true;

        try {
            const response = await fetch('http://127.0.0.1:5000/analyze', {
                method: 'POST',
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Something went wrong during analysis.');
            }

            // Display Results
            biasScoreEl.textContent = formatCurrency(data.bias_score);
            maleAvgEl.textContent = formatCurrency(data.male_avg);
            femaleAvgEl.textContent = formatCurrency(data.female_avg);
            
            explanationText.textContent = data.message;
            
            updateChart(data.male_avg, data.female_avg);
            
            results.classList.remove('hidden');

        } catch (error) {
            errorBox.textContent = error.message;
            errorBox.classList.remove('hidden');
        } finally {
            loading.classList.add('hidden');
            analyzeBtn.disabled = false;
        }
    });

    function formatCurrency(value) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(value);
    }

    function updateChart(maleAvg, femaleAvg) {
        const ctx = document.getElementById('salaryChart').getContext('2d');
        
        if (chartInstance) {
            chartInstance.destroy();
        }

        Chart.defaults.color = '#94A3B8';
        Chart.defaults.font.family = 'Inter';

        chartInstance = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Male', 'Female'],
                datasets: [{
                    label: 'Average Salary ($)',
                    data: [maleAvg, femaleAvg],
                    backgroundColor: [
                        'rgba(0, 245, 255, 0.8)', // Cyan
                        'rgba(34, 197, 94, 0.8)'  // Green
                    ],
                    borderColor: [
                        '#00F5FF',
                        '#22C55E'
                    ],
                    borderWidth: 1,
                    borderRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: '#1A2235',
                        titleColor: '#fff',
                        bodyColor: '#fff',
                        borderColor: 'rgba(255,255,255,0.1)',
                        borderWidth: 1
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(255, 255, 255, 0.05)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });
    }
});
