let form = document.querySelector("#askForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  let formData = new FormData(e.target);

  let loading = document.querySelector("#ask-loading");
  loading.computedStyleMap.display = "block";

  let res = await fetch("/ask", {
    method: "POST",
    body: formData,
  });

  let data = await res.json();

  document.querySelector("#answer").innerText = data.response;

  loading.display.style = "none";
});

let form1 = document.querySelector("#emailForm");
form1.addEventListener("submit", async (e) => {
  e.preventDefault();

  let formData = new FormData(e.target);

  let loading = document.querySelector("#summary-loading");
  loading.computedStyleMap.display = "block";

  let res = await fetch("/summarize", {
    method: "POST",
    body: formData,
  });

  let data = await res.json();

  document.querySelector("#summary").innerText = data.response;
  loading.display.style = "none";
});
