const searchBtn = document.getElementById('search-btn');
const countryInput = document.getElementById('country-input');
const loadingSpinner = document.getElementById('loading-spinner');
const countryInfo = document.getElementById('country-info');
const borderingCountries = document.getElementById('bordering-countries');
const errorMessage = document.getElementById('error-message');

async function searchCountry(countryName) {
    try {
        if (!countryName) {
            throw new Error("Please enter a country name.");
        }

        // Reset UI
        errorMessage.textContent = "";
        countryInfo.innerHTML = "";
        borderingCountries.innerHTML = "";
        loadingSpinner.classList.remove('hidden');

        // Fetch country data
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);

        if (!response.ok) {
            throw new Error("Country not found. Please try again.");
        }

        const data = await response.json();
        const country = data[0];

        // Update country info
        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : "N/A"}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;

        // Fetch bordering countries
        if (country.borders && country.borders.length > 0) {
            for (let code of country.borders) {
                const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
                const borderData = await borderResponse.json();
                const neighbor = borderData[0];

                const borderCard = document.createElement('div');
                borderCard.classList.add('border-card');
                borderCard.innerHTML = `
                    <h4>${neighbor.name.common}</h4>
                    <img src="${neighbor.flags.svg}" alt="${neighbor.name.common} flag">
                `;
                borderingCountries.appendChild(borderCard);
            }
        } else {
            borderingCountries.innerHTML = "<p>No bordering countries.</p>";
        }

    } catch (error) {
        errorMessage.textContent = error.message;
    } finally {
        loadingSpinner.classList.add('hidden');
    }
}

// Button click
searchBtn.addEventListener('click', () => {
    const countryName = countryInput.value.trim();
    searchCountry(countryName);
});

// Enter key support
countryInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        searchCountry(countryInput.value.trim());
    }
});

