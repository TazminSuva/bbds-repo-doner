const form = document.getElementById('donorForm');
const donorList = document.getElementById('donorList');
const search = document.getElementById('search');

let donors = [];

// Form Submit
form.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const bloodGroup = document.getElementById('bloodGroup').value;
    const division = document.getElementById('division').value;
    const district = document.getElementById('district').value;

    const donor = {name, email, bloodGroup, division, district};
    donors.push(donor);

    renderDonors(donors);
    form.reset();
});

// Search Donors
search.addEventListener('input', function(){
    const term = search.value.toLowerCase();
    const filtered = donors.filter(d => 
        d.name.toLowerCase().includes(term) || 
        d.bloodGroup.toLowerCase().includes(term) ||
        d.division.toLowerCase().includes(term) ||
        d.district.toLowerCase().includes(term)
    );
    renderDonors(filtered);
});

// Render Donor List
function renderDonors(list) {
    donorList.innerHTML = '';
    list.forEach((d, i) => {
        donorList.innerHTML += `<li>${i+1}. ${d.name} - ${d.email} - ${d.bloodGroup} - ${d.division} - ${d.district}</li>`;
    });
}

