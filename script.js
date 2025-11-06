document.getElementById("reserveForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const people = document.getElementById("people").value;
    const date = document.getElementById("date").value;

    const res = await fetch("/reserve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, people, date })
    });

    const data = await res.json();
    document.getElementById("responseMsg").innerText = data.message;
});
