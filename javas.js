const education = [
  { title: "BS Information Technology", place: "New Era University", when: "2024 – Present" },
  { title: "Member, New Era University Camera Club (NEUCC)", place: "New Era University", when: "Nov 2025 – Present" }
];

const subjects = [
  { name: "Programming", note: "Java, Python and SQL for building and querying applications." },
  { name: "Database Systems", note: "Relational SQL and NoSQL, backed by an IBM certification." },
  { name: "Computer Networking", note: "Designing and simulating networks in Cisco Packet Tracer." },
  { name: "Data Analytics", note: "Analysis with AI tools, certified through SoloLearn." },
  { name: "Web Development", note: "HTML, CSS and JavaScript for responsive pages." }
];

const certs = [
  { name: "Gemini Certified University Student", issuer: "Google", url: "https://edu.google.accredible.com/7ac8fbac-23c6-4f2d-81c4-56d85640b1dc#acc.KBaOZmLN" },
  { name: "Data Analytics with AI", issuer: "SoloLearn", url: "https://www.sololearn.com/certificates/CC-UIEMU0JO" },
  { name: "NoSQL and DBaaS 101", issuer: "IBM", url: "https://courses.cognitiveclass.ai/certificates/e47ed10cf79d422594a705801dc8f5b4" }
];

const skillGroups = [
  { title: "Programming", items: ["Java", "SQL", "Python", "React Native"] },
  { title: "Tools", items: ["Cisco Packet Tracer", "Lucidchart", "IntelliJ", "Figma", "HTML", "CSS", "JavaScript"] },
  { title: "Creative", items: ["Photography", "Photo editing", "Studio Organization", "Videography (learning)"] } 
];

const cameras = [
  ["24-105mm", "Canon EOS R50"],
  ["17-70mm", "Sony a6400"],
  ["18-140mm", "Canon EOS 200D, Nikon D7200, Nikon D5100, Nikon D5000"],
  ["50mm", "Nikon D3200, Sony a6400"]
];

const goals = [
  { tag: "Primary goal", title: "Become a Network Engineer", text: "Design, secure and maintain reliable networks, building on my Cisco Packet Tracer practice and wireless knowledge." },
  { tag: "Next step", title: "Training and internships", text: "Gain hands-on industry experience and work with teams to create more efficient, innovative solutions." },
  { tag: "Creative path", title: "Grow in photography and video", text: "Move from beginner to intermediate in photography and expand into videography from skills and experience in school and work." }
];

const links = [
  { label: "Email", url: "mailto:felicityzoe23@gmail.com" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/felicity-zoe-villa-4a464a3a0" },
  { label: "GitHub", url: "https://github.com/felicityzoevilla" },
  { label: "Instagram", url: "https://www.instagram.com/fzi_vey/" },
  { label: "Facebook", url: "https://www.facebook.com/fzzzzvvv/" }
];

/* ---------- Rendering ---------- */
const $ = id => document.getElementById(id);

$('timeline').innerHTML = education.map(e => `
  <li><strong>${e.title}</strong><br>${e.place}<br><span class="when">${e.when}</span></li>`).join('');

$('subjects').innerHTML = subjects.map(s => `
  <div class="col-sm-6"><div class="card-item"><h3>${s.name}</h3><p class="mb-0 small">${s.note}</p></div></div>`).join('');

$('certs').innerHTML = certs.map(c => `
  <div class="col-md-4"><div class="card-item d-flex flex-column">
    <span class="tag">${c.issuer}</span>
    <h3 class="mt-1">${c.name}</h3>
    <a class="mt-auto" href="${c.url}" target="_blank" rel="noopener">Verify certificate</a>
  </div></div>`).join('');

$('skillGroups').innerHTML = skillGroups.map(g => `
  <div class="col-md-4"><h3 class="h5">${g.title}</h3>
    ${g.items.map(i => `<span class="badge badge-skill">${i}</span>`).join('')}
  </div>`).join('');

$('cameras').innerHTML = cameras.map(c => `<tr><td>${c[0]}</td><td>${c[1]}</td></tr>`).join('');

$('goalCards').innerHTML = goals.map(g => `
  <div class="col-md-4"><div class="card-item">
    <span class="tag">${g.tag}</span><h3 class="mt-1">${g.title}</h3><p class="mb-0 small">${g.text}</p>
  </div></div>`).join('');

$('links').innerHTML = links.map(l => `
  <a class="btn btn-outline-dark" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join('');

$('year').textContent = new Date().getFullYear();

/* Fall back to initials if the profile photo cannot load */
$('avatar').addEventListener('error', e => {
  e.target.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#16263d"/><text x="100" y="118" font-size="64" text-anchor="middle" fill="#e8a33d" font-family="Verdana">FV</text></svg>');
}, { once: true });