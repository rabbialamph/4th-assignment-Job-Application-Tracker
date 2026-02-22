let currentTab = "all";

const jobs = [
{ id:1, company:"Nicola Tech", position:"Frontend Developer", location:"Bangladesh", type:"Full-time", salary:"$800", description:"Build scalable web applications.", status:"not-applied"},

{ id:2, company:"SonarTori", position:"Backend Engineer", location:"Bangladesh", type:"Full-time", salary:"$5000", description:"Develop cloud-based APIs.", status:"not-applied"},

{ id:3, company:"Microsoft", position:"UI Designer", location:"Canada", type:"Contract", salary:"$3500", description:"Design enterprise dashboards.", status:"not-applied"},

{ id:4, company:"Meta", position:"React Developer", location:"Remote", type:"Full-time", salary:"$4500", description:"Build social features.", status:"not-applied"},

{ id:5, company:"Netflix", position:"QA Engineer", location:"UK", type:"Full-time", salary:"$3000", description:"Test streaming platform.", status:"not-applied"},

{ id:6, company:"Spotify", position:"Data Analyst", location:"Sweden", type:"Full-time", salary:"$3800", description:"Analyze music usage data.", status:"not-applied"},

{ id:7, company:"Tesla", position:"Software Engineer", location:"USA", type:"Full-time", salary:"$6000", description:"Automotive system software.", status:"not-applied"},

{ id:8, company:"Airbnb", position:"Full Stack Developer", location:"Remote", type:"Contract", salary:"$4200", description:"Booking management system.", status:"not-applied"}
];



const counter = document.getElementById('jobCounter');
const emptyState = document.getElementById('emptyState');

function findjobs(){
    counter.innerHTML = '';
const filtered = currentTab === 'all'
? jobs
: jobs.filter(job => job. status === currentTab);


document.getElementById('tabCount').innerText = filtered.length + ' Jobs';

if(filtered.length === 0){
    emptyState.classList.remove('hidden');
}else{
    emptyState.classList.add('hidden');
}

filtered.forEach(job => {
    const badgeColor = job.status === 'interview' ? 'bg-green-100 text-green-700' : job.status === 'rejected' ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-700';
    
    const badgeText = job.status === 'interview' ? 'INTERVIEW' : job.status === 'rejected' ? 'REJECTED' : 'NOT APPLIED';

const card = document.createElement('div');
card.className = 'bg-white p-5 rounded-xl shadow relative';

card.innerHTML = `
      <button onclick="deleteJob(${job.id})"
        class="absolute top-3 right-3 text-gray-400 hover:text-red-500"><i class="fa-regular fa-trash-can"></i></button>

      <h3 class="font-bold text-lg text-blue-950">${job.company}</h3>
      <p class="text-gray-600">${job.position}</p>
      <p class="text-sm text-gray-500 mb-2">${job.location} • ${job.type} • ${job.salary}</p>

      <span class="px-3 py-1 text-xs rounded ${badgeColor}">
        ${badgeText}
      </span>

      <p class="text-sm mt-3">${job.description}</p>

      <div class="flex gap-2 mt-4">
        <button onclick="updateStatus(${job.id}, 'interview')"
          class="border border-green-500 text-green-600 px-3 py-1 rounded text-sm">
          Interview
        </button>

        <button onclick="updateStatus(${job.id}, 'rejected')"
          class="border border-red-500 text-red-600 px-3 py-1 rounded text-sm">
          Rejected
        </button>
      </div>
    `;

    counter.appendChild(card);
  });

    updateDashboard();
}


function updateStatus(id,status){
    const job = jobs.find(j => j.id === id);

    if (job.status === status){
        job.status = 'not-applied';
    }else{
        job.status = status;
    
    }
   findjobs();
}


function deleteJob(id){
    const index = jobs.findIndex(j => j.id === id);
    jobs.splice(index,1);
    findjobs();
}

function updateDashboard(){
    document.getElementById('interviewCount').innerText = jobs.filter(j => j.status === 'interview').length;

    document.getElementById('rejectedCount').innerText = jobs.filter(j => j.status === 'rejected').length;

    document.getElementById('totalCount').innerText = jobs.length;
}

document.querySelectorAll('.btn').forEach(btn =>{
    btn.addEventListener('click', function(){

      document.querySelectorAll('.btn').forEach(t =>{
          t.classList.remove('bg-sky-600', 'text-white');
          t.classList.add('bg-gray-200');

        });
     this.classList.remove('bg-gray-200');
     this.classList.add('bg-sky-600', 'text-white');

     currentTab = this.dataset.btn;
     findjobs();

    });
});


findjobs();

  

