const countryName = new URLSearchParams(window.location.search).get("name") || "Egypt";
document.getElementById("country-content").innerHTML = renderCountry(countries.find(function (country) { return country.name === countryName; }) || countries[1]);
