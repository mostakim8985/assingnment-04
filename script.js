let interviewList = [];
let rejectedList = [];
let currentStatus = 'btnAll';

const total = document.getElementById('totalCount');
const interCountCount = document.getElementById('interCount');
const rejCountCount = document.getElementById('rejCount');
const availableJobs = document.querySelector('.availJobs');

const allFilterBtn = document.getElementById('btnAll');
const interviewFilterBtn = document.getElementById('interview-con');
const rejectedFilterBtn = document.getElementById('rejBtn');

const allCardSection = document.getElementById('alContainer');
const mainContainer = document.querySelector('main');
const filterSection = document.getElementById('filtered-section');
const filterSection0 = document.getElementById('filtered-section0');
const noJobSection = document.getElementById('noJob');


function calculateCount() {
    const totalInterview = interviewList.length;
    const totalRejected = rejectedList.length;
    const totalAll = totalInterview + totalRejected + Array.from(allCardSection.children).filter(card => {
        const status = card.querySelector('.status').innerText;
        return status === 'Not Applicable' || status === 'PENDING';
    }).length;

    total.innerText = totalAll;
    interCountCount.innerText = totalInterview;
    rejCountCount.innerText = totalRejected;

    if (currentStatus === 'btnAll') availableJobs.innerText = `${totalAll} Jobs`;
    else if (currentStatus === 'interview-con') availableJobs.innerText = `${totalInterview} of ${totalAll} Jobs`;
    else if (currentStatus === 'rejBtn') availableJobs.innerText = `${totalRejected} of ${totalAll} Jobs`;

    showNoJobs();
}

function showNoJobs() {
    let count = 0;
    if (currentStatus === 'btnAll') count = allCardSection.children.length;
    else if (currentStatus === 'interview-con') count = interviewList.length;
    else if (currentStatus === 'rejBtn') count = rejectedList.length;

    if (count === 0) noJobSection.classList.remove('hidden');
    else noJobSection.classList.add('hidden');
}


function toggleStyle(id) {
    currentStatus = id;
    allFilterBtn.classList.add('btn-soft');
    interviewFilterBtn.classList.add('btn-soft');
    rejectedFilterBtn.classList.add('btn-soft');
    document.getElementById(id).classList.remove('btn-soft');

    if (id === 'btnAll') {
        allCardSection.classList.remove('hidden');
        filterSection0.classList.add('hidden');
    } else {
        allCardSection.classList.add('hidden');
        filterSection0.classList.remove('hidden');
        if (id === 'interview-con') renderInterview();
        if (id === 'rejBtn') renderRejected();
    }
    calculateCount();
}


function updateAllViewStatus(cardInfo) {
    const allCards = allCardSection.querySelectorAll('.flex');
    for(let card of allCards)  {
        const name = card.querySelector('.company-Name').innerText;
        if (name === cardInfo.companyName) {
            const statusEl = card.querySelector('.status');
            statusEl.innerText = cardInfo.status;
            statusEl.classList.remove('border-green-500', 'text-green-500', 'border-red-500', 'text-red-500');
            if (cardInfo.status === 'INTERVIEW') statusEl.classList.add('border-green-500', 'text-green-500');
            if (cardInfo.status === 'REJECTED') statusEl.classList.add('border-red-500', 'text-red-500');
        }
    };
}


mainContainer.addEventListener('click', function (event) {


 if (event.target.classList.contains('deleteBtn')) {

        const card = event.target.closest('.cards');
        const companyName = card.querySelector('.company-Name').innerText;

        
        interviewList = interviewList.filter(job => job.companyName !== companyName);

        
        rejectedList = rejectedList.filter(job => job.companyName !== companyName);

        
        card.remove();

       
        calculateCount();

        return;
    }











    
    if (event.target.classList.contains('interviewBtn') || event.target.classList.contains('rejectBtn')) {
        const parenNode = event.target.closest('.flex');
        const companyName = parenNode.querySelector('.company-Name').innerText;
        const jobTitle = parenNode.querySelector('.job-title').innerText;
        const jobType = parenNode.querySelector('.job-type').innerText;
        const jobDescription = parenNode.querySelector('.job-description').innerText;

        const status = event.target.classList.contains('interviewBtn') ? 'INTERVIEW' : 'REJECTED';
        const cardInfo = {
            companyName,
            jobTitle,
            jobType,
            status,
            jobDescription
        };

        if (status === 'INTERVIEW') {
            if (!interviewList.find(items => items.companyName === companyName)) interviewList.push(cardInfo);
            rejectedList = rejectedList.filter(items => items.companyName !== companyName);
        } else {
            if (!rejectedList.find(items => items.companyName === companyName)) rejectedList.push(cardInfo);
            interviewList = interviewList.filter(items => items.companyName !== companyName);
        }

        updateAllViewStatus(cardInfo);

        if (currentStatus === 'interview-con') renderInterview();
        if (currentStatus === 'rejBtn') renderRejected();

        calculateCount();
    }
});


function renderInterview() {
    filterSection.innerHTML = '';
    for(let job of interviewList)  {
        const div = document.createElement('div');
        div.className = 'flex justify-between';
        div.innerHTML = `
                      <div>
                    <div>
                        <h3 class="company-Name text-[18px] font-bold">${job.companyName}</h3>
                        <p class="job-title text-[16px] text-gray-500">${job.jobTitle}</p>
                    </div>
                    <div>
                        <p class="job-type my-3 text-[14px] text-gray-500">${job.jobType}</p>
                        <div class="btn btn-disabled mb-3 border-2 border-green-500 text-green-500 status w-fit">${job.status}</div>
                        <p class="job-description text-[14px] text-gray-700">${job.jobDescription}</p>
                    </div>
                    <div class="mt-4 space-x-2">
                        <button class="btn text-green-500 border-[2px] border-green-500 interviewBtn">INTERVIEW</button>
                        <button class="btn text-red-500 border-[2px] border-red-500 rejectBtn">REJECTED</button>
                    </div>
                     
                </div>
                <div>
                    <button class="btn h-fit py-2 w-fit text-red-500 deleteBtn"><i class="fa-solid fa-trash-can"></i></button>
                </div>`;
        filterSection.appendChild(div);
    };
    filterSection.classList.remove('hidden');
}

function renderRejected() {
    filterSection.innerHTML = '';
    for(let job of rejectedList) {
        const div = document.createElement('div');
        div.className = 'flex justify-between';
        div.innerHTML = `
                     <div>
                    <div>
                        <h3 class="company-Name text-[18px] font-bold">${job.companyName}</h3>
                        <p class="job-title text-[16px] text-gray-500">${job.jobTitle}</p>
                    </div>
                    <div>
                        <p class="job-type my-3 text-[14px] text-gray-500">${job.jobType}</p>
                        <div class="btn btn-disabled mb-3 border-2 border-red-500 text-red-500 status w-fit">${job.status}</div>
                        <p class="job-description text-[14px] text-gray-700">${job.jobDescription}</p>
                    </div>
                    <div class="mt-4 space-x-2">
                        <button class="btn text-green-500 border-[2px] border-green-500 interviewBtn">INTERVIEW</button>
                        <button class="btn text-red-500 border-[2px] border-red-500 rejectBtn">REJECTED</button>
                    </div>
                    
                </div>
                 <div>
                    <button class="btn h-fit py-2 w-fit text-red-500 deleteBtn"><i class="fa-solid fa-trash-can"></i></button>
                </div>`;
        filterSection.appendChild(div);
    };
    filterSection.classList.remove('hidden');
}

calculateCount();