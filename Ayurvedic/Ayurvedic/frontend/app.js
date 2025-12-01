document.addEventListener('DOMContentLoaded', () => {
    const form   = document.getElementById('medicineForm');
    const output = document.getElementById('output');
  
    form.addEventListener('submit', async e => {
      e.preventDefault();
  
      // 1) Gather inputs
      const symptoms = Array.from(
        form.querySelectorAll('input[name="symptom"]:checked')
      ).map(cb => cb.value);
  
      const payload = {
        symptoms: symptoms,
        age:       form.age.value,
        gender:    form.gender.value,
        severity:  form.severity.value
      };
  
      // 2) Call /predict
      try {
        const res  = await fetch('/predict', {
          method:  'POST',
          headers: {'Content-Type': 'application/json'},
          body:    JSON.stringify(payload)
        });
        const data = await res.json();
  
        // 3) Show results
        output.style.display = 'block';

        output.innerHTML = `
        <p><strong>Selected Symptoms:</strong></p>
        <ul>${symptoms.map(s => `<li>${s}</li>`).join('')}</ul>
        <p><strong>Disease:</strong> ${data.disease}</p>
        <p><strong>Medicines:</strong></p>
        <ol>${data.medicines.map(m => `<li>${m}</li>`).join('')}</ol>
        <button id="closeBtn" style="width:100px;position:absolute; bottom:10px;background:green; color:white; border:none;padding-top:5px; border-radius:5px;cursor:pointer;">Close</button>
      `;
      document.getElementById("closeBtn").addEventListener("click", () => {
        output.classList.remove("show");
        setTimeout(() => output.style.display = "none", 500); // matches transition
      });
      
      
    }
 catch (err) {
        console.error(err);
        alert('Prediction failed.');
      }
    });
  });