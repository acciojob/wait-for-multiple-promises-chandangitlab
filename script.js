//your JS code here. If required.
const output = document.getElementById("output");

function createPromise(name) {
  const delay = Math.random() * 1900 + 1000; // Random delay between 1s and 2.9s
  const start = performance.now();

  return new Promise((resolve) => {
    setTimeout(() => {
      const timeTaken = ((performance.now() - start) / 1000).toFixed(3);
      resolve({ name, timeTaken });
    }, delay);
  });
}

const totalStart = performance.now();

const promises = [
  createPromise("Promise 1"),
  createPromise("Promise 2"),
  createPromise("Promise 3"),
];

Promise.all(promises).then((results) => {
  const totalTime = ((performance.now() - totalStart) / 1000).toFixed(3);

  output.innerHTML = "";

  results.forEach((result) => {
    const row = `<tr>
      <td>${result.name}</td>
      <td>${result.timeTaken}</td>
    </tr>`;
    output.innerHTML += row;
  });

  output.innerHTML += `<tr>
    <td>Total</td>
    <td>${totalTime}</td>
  </tr>`;
});