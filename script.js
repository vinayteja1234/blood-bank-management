document.addEventListener('DOMContentLoaded', () => {
  const donorForm = document.getElementById('donorForm');
  const successMessage = document.getElementById('successMessage');

  if (donorForm) {
    donorForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const bloodGroup = document.getElementById('bloodGroup').value;
      const contact = document.getElementById('contact').value.trim();

      if (name && bloodGroup && contact) {
        // Simulate storing data (can be connected to backend later)
        console.log({ name, bloodGroup, contact });

        donorForm.reset();
        successMessage.classList.remove('hidden');
        setTimeout(() => successMessage.classList.add('hidden'), 3000);
      } else {
        alert('Please fill all fields!');
      }
    });
  }
});
