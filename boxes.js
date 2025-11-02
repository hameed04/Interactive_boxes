


    const offers = document.querySelectorAll('.offer');
    const totalEl = document.getElementById('total');
    const radios = document.querySelectorAll('input[name="unit"]');

    radios.forEach(radio => {
      radio.addEventListener('change', () => {
        offers.forEach(offer => {
          offer.classList.remove('active');
          const opt = offer.querySelector('.options');
          if (opt) opt.style.display = 'none';
        });

        const selectedOffer = radio.closest('.offer');
        selectedOffer.classList.add('active');

        // Show extra options for 2 units
        const selectedOptions = selectedOffer.querySelector('.options');
        if (selectedOptions) selectedOptions.style.display = 'block';

        // Update total
        const price = selectedOffer.getAttribute('data-price');
        totalEl.textContent = `$${price}.00 USD`;
      });
    });
