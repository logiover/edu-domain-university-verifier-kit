const key = process.env.RAPIDAPI_KEY;
if (!key) {
  console.error('Set RAPIDAPI_KEY first (free tier: https://rapidapi.com/logiover/api/global-universities-research-institutions-api)');
  process.exit(1);
}
const inputs = process.argv.slice(2);
const targets = inputs.length ? inputs : ['alice@mit.edu', 'student@ox.ac.uk', 'user@gmail.com'];
const host = 'global-universities-research-institutions-api.p.rapidapi.com';

for (const item of targets) {
  const res = await fetch(`https://${host}/by-domain?domain=${encodeURIComponent(item)}`, {
    headers: { 'X-RapidAPI-Key': key, 'X-RapidAPI-Host': host },
  });
  if (res.status === 404) {
    console.log(item, '-> NOT AN ACADEMIC INSTITUTION');
    continue;
  }
  const { data } = await res.json();
  console.log(item, '-> VERIFIED:', data.primary_institution.name, `(${data.primary_institution.location.country})`);
}
