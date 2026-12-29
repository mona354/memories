// Our memories ❤️
const START_DATE = "2026-09-26";

const milestones = [
  {
    date: "26 September 2026",
    title: "first time we talk",
    note: "And that’s where our story began.❤️"
  },
  {
    date: "9 November 2026",
    title: "Our first date, just the two of us.",
    note: " كان اول يوم نخرج فيه سوا لوحنا وجيت اخدتني من الامتحان وقعدنا نشرب عصير ونتكلم وعملتلي فطار يومها"
  },
  {
    date: "17 December 2026",
    title: "One of the happiest days of my life",
    note: " يوم الملاهي كنت بجد مبسوطه اوي اوي واكتر يوم كانت ضحكتي من قلبي"
  }
];

const openButton = document.getElementById("openEnvelope");

openButton.addEventListener("click", () => {
  openButton.classList.add("open");

  setTimeout(() => {
    document.getElementById("letter").classList.remove("hidden");
    document.getElementById("letter").scrollIntoView({
      behavior: "smooth"
    });
  }, 450);

  ["memories", "countdown", "dates", "footer"].forEach(id => {
    document.getElementById(id).classList.remove("hidden");
  });
});

document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => document.getElementById(button.dataset.scroll).scrollIntoView({behavior:"smooth"}));
});

function updateCounter() {
  const start = new Date(START_DATE + "T00:00:00");
  const diff = Math.max(0, Date.now() - start.getTime());

  const day = 86400000;
  const hour = 3600000;
  const minute = 60000;

  document.getElementById("days").textContent =
    Math.floor(diff / day);

  document.getElementById("hours").textContent =
    Math.floor((diff % day) / hour);

  document.getElementById("minutes").textContent =
    Math.floor((diff % hour) / minute);

  document.getElementById("seconds").textContent =
    Math.floor((diff % minute) / 1000);

  document.getElementById("sinceDateLabel").textContent =
    start.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
}

updateCounter();
setInterval(updateCounter, 1000);

const timeline = document.getElementById("timeline");

timeline.innerHTML = "";

milestones.forEach(item => {
  const article = document.createElement("article");

  article.innerHTML = `
    <span class="timeline-dot">♥</span>
    <div>
      <small>${item.date}</small>
      <h3>${item.title}</h3>
      <p>${item.note}</p>
    </div>
  `;

  timeline.appendChild(article);
});

document.getElementById("photoPicker").addEventListener("change", event => {
  const grid = document.getElementById("photoGrid");
  [...event.target.files].forEach((file, index) => {
    const url = URL.createObjectURL(file);
    const figure = document.createElement("figure");
    figure.className = "memory-card";
    const img = document.createElement("img");
    img.src = url; img.alt = "ذكرى من صوركم";
    const caption = document.createElement("figcaption");
    caption.textContent = `ذكرى ${index + 1} ❤️`;
    figure.append(img, caption); grid.append(figure);
  });
});
document.getElementById("backTop").addEventListener("click", () => {
  document.getElementById("home").scrollIntoView({behavior:"smooth"});
  openButton.classList.remove("open");
});
