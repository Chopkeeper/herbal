import fetch from 'node-fetch';

async function test() {
  const res = await fetch('http://localhost:3000/api/materials');
  const text = await res.text();
  console.log('Status:', res.status);
  console.log('Body starts with:', text.substring(0, 30));
}
test();
