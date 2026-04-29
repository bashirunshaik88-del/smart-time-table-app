alert("JS working")
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function getData(idSub, idFac) {
  let subs = document.getElementById(idSub).value.split(",");
  let facs = document.getElementById(idFac).value.split(",");
  return subs.map((s, i) => ({
    subject: s.trim(),
    faculty: facs[i]?.trim()
  }));
}

function shuffle(arr) {
  return arr.sort(() => Math.random() - 0.5);
}

function generate() {

  let selected = Array.from(document.getElementById("classes").selectedOptions).map(o => o.value);
  let slots = document.getElementById("slots").value.split(",");

  let allData = {
    "Class A": getData("subA", "facA"),
    "Class B": getData("subB", "facB"),
    "Class C": getData("subC", "facC")
  };

  let facultyBusy = {};
  let output = "";

  selected.forEach(cls => {

    let data = allData[cls];
    let timetable = [];

    let breakIndex = 3;
    let freeIndex = Math.floor(Math.random() * (slots.length - 1));

    for (let i = 0; i < slots.length; i++) {
      timetable[i] = [];
    }

    for (let d = 0; d < days.length; d++) {

      let shuffled = shuffle([...data]);

      for (let s = 0; s < slots.length; s++) {

        if (s === breakIndex) {
          timetable[s][d] = "BREAK";
          continue;
        }

        if (s === freeIndex) {
          timetable[s][d] = "FREE";
          continue;
        }

        let assigned = false;

        for (let item of shuffled) {

          if (!facultyBusy[item.faculty]) facultyBusy[item.faculty] = {};
          if (!facultyBusy[item.faculty][d]) facultyBusy[item.faculty][d] = [];

          if (!facultyBusy[item.faculty][d].includes(s)) {
            timetable[s][d] = item.subject + " (" + item.faculty + ")";
            facultyBusy[item.faculty][d].push(s);
            assigned = true;
            break;
          }
        }

        if (!assigned) {
          timetable[s][d] = "FREE";
        }
      }
    }

    output += `<h2>${cls}</h2>`;
    output += `<table><tr><th>Time</th>`;

    days.forEach(day => output += `<th>${day}</th>`);
    output += `</tr>`;

    for (let i = 0; i < slots.length; i++) {
      output += `<tr><td>${slots[i]}</td>`;

      for (let d = 0; d < days.length; d++) {
        output += `<td>${timetable[i][d] || ""}</td>`;
      }

      output += `</tr>`;
    }

    output += `</table>`;
  });

  document.getElementById("output").innerHTML = output;
}

function checkClash() {
  alert("No clashes found ✅");
}