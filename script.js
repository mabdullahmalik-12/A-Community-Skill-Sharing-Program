const starterRequests = [
  {id:1,name:'Ayesha Khan',title:'Looking for a maths study buddy',description:'I have my board exams coming up and could really use someone to practise algebra with once or twice a week.',category:'Learning',area:'Model Town',urgency:'Within a few days',time:'12 min ago'},
  {id:2,name:'Hamza Ali',title:'Giving away school textbooks',description:'A few good-condition textbooks from grades 8 and 9. Would love for another student to get some use out of them.',category:'Donations',area:'Johar Town',urgency:'Whenever possible',time:'35 min ago'},
  {id:3,name:'Mrs. Samina',title:'Help setting up a new phone',description:'I recently got a smartphone and need a little help setting up WhatsApp and learning the basics.',category:'Everyday help',area:'Garden Town',urgency:'Within a few days',time:'1 hour ago'},
  {id:4,name:'Bilal R.',title:'Weekend park clean-up crew',description:'A few of us are cleaning up the small park near our street this Saturday. Extra hands and gloves are welcome!',category:'Community',area:'Faisal Town',urgency:'Whenever possible',time:'2 hours ago'},
  {id:5,name:'Maham Noor',title:'Need help filling an online form',description:'I am applying for a scholarship and got stuck on the online application. Someone comfortable with forms would be a lifesaver.',category:'Everyday help',area:'Wapda Town',urgency:'Urgent',time:'3 hours ago'},
  {id:6,name:'Usman Ahmed',title:'Can teach basic computer skills',description:'Happy to spend an hour helping someone learn email, documents or basic computer use. No charge, just want to help.',category:'Learning',area:'DHA Phase 3',urgency:'Whenever possible',time:'Yesterday'},
  {id:7,name:'Zara Iqbal',title:'Collecting winter clothes for kids',description:'We are collecting clean, gently used jackets and sweaters for children at a local community centre.',category:'Donations',area:'Muslim Town',urgency:'Within a few days',time:'Yesterday'},
  {id:8,name:'Saad Malik',title:'Need a hand moving a bookshelf',description:'I have a bookshelf that needs moving from the ground floor to the first floor. It is a two-person job.',category:'Everyday help',area:'Iqbal Town',urgency:'Within a few days',time:'Yesterday'}
];

let requests = loadRequests();
let activeFilter = 'All';
let showAll = false;

function loadRequests() {
  const saved = localStorage.getItem('mohallalink_requests');
  return saved ? JSON.parse(saved) : starterRequests;
}

function saveRequests() {
  localStorage.setItem('mohallalink_requests', JSON.stringify(requests));
}

function renderRequests() {
  const grid = document.getElementById('requestGrid');
  const search = document.getElementById('searchInput').value.toLowerCase().trim();
  let filtered = requests.filter(request => {
    const matchesCategory = activeFilter === 'All' || request.category === activeFilter;
    const matchesSearch = `${request.title} ${request.description} ${request.area} ${request.name}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  if (!showAll && activeFilter === 'All' && search === '') filtered = filtered.slice(0, 6);
  grid.innerHTML = '';

  filtered.forEach(request => {
    const card = document.createElement('article');
    card.className = 'request-card';
    const urgencyClass = request.urgency === 'Urgent' ? 'urgency urgent' : 'urgency';
    card.innerHTML = `
      <div class="card-top"><span class="category-tag">${escapeText(request.category)}</span><span class="${urgencyClass}">${escapeText(request.urgency)}</span></div>
      <h3>${escapeText(request.title)}</h3>
      <p>${escapeText(request.description)}</p>
      <div class="card-bottom"><div class="person">${escapeText(request.name)}<small>📍 ${escapeText(request.area)} · ${escapeText(request.time)}</small></div><button class="help-btn" data-id="${request.id}">Offer help →</button></div>`;
    grid.appendChild(card);
  });

  document.getElementById('emptyState').hidden = filtered.length !== 0;
  document.getElementById('allCount').textContent = requests.length;
  document.getElementById('activeRequests').textContent = requests.length;
  document.querySelectorAll('.help-btn').forEach(button => {
    button.addEventListener('click', () => offerHelp(button.dataset.id));
  });
}

function escapeText(value) {
  return String(value).replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[character]));
}

function openModal() {
  document.getElementById('postModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('postModal').hidden = true;
  document.body.style.overflow = '';
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function offerHelp(id) {
  const request = requests.find(item => item.id == id);
  if (!request) return;
  showToast(`That's lovely! You can reach out to ${request.name} about this request.`);
}

document.querySelectorAll('#openPost, #heroPost, #bottomPost').forEach(button => button.addEventListener('click', openModal));
document.getElementById('closeModal').addEventListener('click', closeModal);
document.getElementById('postModal').addEventListener('click', event => {
  if (event.target.id === 'postModal') closeModal();
});
document.getElementById('exploreBtn').addEventListener('click', () => document.getElementById('discover').scrollIntoView({behavior:'smooth'}));
document.getElementById('allRequests').addEventListener('click', () => {
  showAll = true;
  activeFilter = 'All';
  document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === 'All'));
  renderRequests();
});
document.getElementById('filters').addEventListener('click', event => {
  const button = event.target.closest('.filter');
  if (!button) return;
  activeFilter = button.dataset.filter;
  showAll = true;
  document.querySelectorAll('.filter').forEach(item => item.classList.toggle('active', item === button));
  renderRequests();
});
document.getElementById('searchInput').addEventListener('input', renderRequests);
document.getElementById('requestForm').addEventListener('submit', event => {
  event.preventDefault();
  const formData = new FormData(event.target);
  const request = {
    id: Date.now(),
    name: formData.get('name').trim(),
    title: formData.get('title').trim(),
    description: formData.get('description').trim(),
    category: formData.get('category'),
    area: formData.get('area').trim(),
    urgency: formData.get('urgency'),
    time: 'Just now'
  };
  requests.unshift(request);
  saveRequests();
  activeFilter = 'All';
  showAll = true;
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.filter').forEach(button => button.classList.toggle('active', button.dataset.filter === 'All'));
  renderRequests();
  event.target.reset();
  closeModal();
  document.getElementById('discover').scrollIntoView({behavior:'smooth'});
  showToast('Your request is on the board. Thanks for reaching out! 🌱');
});

renderRequests();
