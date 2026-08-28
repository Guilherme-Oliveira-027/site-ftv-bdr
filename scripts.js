const players = [
  'Devon','Binho','Mateus','Magrão','Haunyr','Gean','Alef','Fransérgio'
];

const storageKey = 'fv_matches_v1';
let matches = JSON.parse(localStorage.getItem(storageKey) || '[]');

function isRankedDate(date) {
  const d = new Date(date);
  const day = d.getDay(); // 0=domingo,1=segunda,...5=sexta
  return day === 1 || day === 5;
}

function save() {
  localStorage.setItem(storageKey, JSON.stringify(matches));
}

function computeRanking(pointsPerWin) {
  const stats = {};
  players.forEach(p => stats[p] = {wins:0, rankedWins:0, points:0});

  matches.forEach(m => {
    const w = m.winner;
    if (!stats[w]) return;
    stats[w].wins += 1;
    if (isRankedDate(m.date)){
      stats[w].rankedWins += 1;
      stats[w].points += Number(pointsPerWin) || 0;
    }
  });

  return Object.keys(stats).map(name => ({name, ...stats[name]}))
    .sort((a,b) => b.points - a.points || b.rankedWins - a.rankedWins || b.wins - a.wins);
}

function renderPlayersOptions(){
  const sel = document.getElementById('winnerSelect');
  sel.innerHTML = '';
  players.forEach(p => {
    const o = document.createElement('option'); o.value = p; o.textContent = p; sel.appendChild(o);
  });
}

function renderRanking(){
  const pointsPerWin = document.getElementById('pointsPerWin').value || 0;
  const rows = computeRanking(pointsPerWin);
  const tbody = document.querySelector('#rankingTable tbody');
  tbody.innerHTML = '';
  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${r.name}</td><td>${r.wins}</td><td>${r.rankedWins}</td><td>${r.points}</td>`;
    tbody.appendChild(tr);
  });
}

function renderMatches(){
  const ul = document.getElementById('matchesList');
  ul.innerHTML = '';
  if (matches.length === 0){
    ul.innerHTML = '<li class="muted">Nenhuma partida registrada.</li>';
    return;
  }
  matches.slice().reverse().forEach(m => {
    const li = document.createElement('li');
    const ranked = isRankedDate(m.date) ? ' (ranqueada)' : '';
    li.textContent = `${m.date} — ${m.winner}${ranked}`;
    ul.appendChild(li);
  });
}

function addMatch(winner, date){
  matches.push({winner, date});
  save();
  renderAll();
}

function clearMatches(){
  if (!confirm('Apagar todas as partidas registradas?')) return;
  matches = [];
  save();
  renderAll();
}

function renderAll(){
  renderRanking();
  renderMatches();
}

document.addEventListener('DOMContentLoaded', () => {
  renderPlayersOptions();
  document.getElementById('matchForm').addEventListener('submit', e => {
    e.preventDefault();
    const winner = document.getElementById('winnerSelect').value;
    const date = document.getElementById('matchDate').value;
    const pointsPerWin = document.getElementById('pointsPerWin').value;
    if (!winner || !date) return alert('Preencha vencedor e data.');
    addMatch(winner, date);
    document.getElementById('matchDate').value = '';
  });

  document.getElementById('pointsPerWin').addEventListener('change', () => renderAll());
  document.getElementById('clearBtn').addEventListener('click', clearMatches);

  renderAll();
});
