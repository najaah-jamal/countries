//(structure) Waxay tilmaamaysaa property-ga la filayo iyo nooca xogta ay yihiin.
interface Country {
  name: { common: string };
  flags: { png?: string; svg?: string };
  area?: number;
}
const container = document.getElementById("countriesContainer") as HTMLDivElement;
const fetchCountries = async () => {
try {
const response = await fetch( 
  "https://restcountries.com/v3.1/independent?status=true");
console.log("Status:", response.status);

if (!response.ok) throw new Error("API failed!");

const data: Country[] = await response.json();
 console.log("Sample country:", data[0]);  

  data.sort((a, b) => a.name.common.localeCompare(b.name.common));

  data.forEach((country) => { 
const card = document.createElement("div");
 card.className =
 "bg-white shadow-md rounded-lg overflow-hidden border hover:shadow-lg transition";

const img = document.createElement("img");
  img.className = "w-full h-40 object-cover";
  img.src = country.flags.png || country.flags.svg || "";
  img.alt = country.name.common;

const info = document.createElement("div");
 info.className = "p-4";

const nameEl = document.createElement("h2");
 nameEl.className = "text-lg font-bold text-gray-700";
 nameEl.textContent = country.name.common;

const areaEl = document.createElement("p");
 areaEl.className = "text-sm text-gray-500 mt-1";
 areaEl.textContent = `Area: ${country.area?.toLocaleString() ?? "N/A"} km²`;

 info.appendChild(nameEl); 
 info.appendChild(areaEl);

  card.appendChild(img);
  card.appendChild(info);

container.appendChild(card);
});
  } catch (error) {
    console.error("Error fetching countries:", error);
    container.innerHTML = `<p class="text-red-500">Failed to load countries.</p>`;
  }
};

fetchCountries();
