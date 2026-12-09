//your JS code here. If required.
const output = document.getElementById("output");

function createPromise(name) {
  const delay = Math.random() * 2000 + 1000; // Random delay between 1s and 3s
  const start = performance.now();

  return new Promise((resolve) => {
    setTimeout(() => {
      const timeTaken = Number(((performance.now() - start) / 1000).toFixed(3));
      resolve({ name, timeTaken });
    }, delay);
  });
}

const promises = [
  createPromise("Promise 1"),
  createPromise("Promise 2"),
  createPromise("Promise 3"),
];

Promise.all(promises).then((results) => {
  output.innerHTML = "";

  results.forEach((result) => {
    const row = `<tr>
      <td>${result.name}</td>
      <td>${result.timeTaken.toFixed(3)}</td>
    </tr>`;
    output.innerHTML += row;
  });

  const maxTime = Math.max(...results.map((r) => r.timeTaken));
  output.innerHTML += `<tr>
    <td>Total</td>
    <td>${maxTime.toFixed(3)}</td>
  </tr>`;
});