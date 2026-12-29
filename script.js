// Our memories ❤️
const START_DATE = "2026-09-26";


const milestones = [
  {
    date: "26 September 2026",
    title: "first time we talk",
    note: "And that’s where our story began.❤️"
  },
  {
    date: "",
    title: "I'm going to talk about you a little bit now.🌚",
    note: "اول حاجه والي كل مره بتسألني اي اكتر حاجه بحبها فيك هي حنيتك انت حنين اوي وخوفك عليا ومعاملتك ليا اني بنتك بجد خلتني اعرف ابقي طفله معاك وضعيفه قدامك من غير ما اخاف. بحبك وبحب شخصيتك وبحب اهتمامك بيا، ويارب متتغيرش معايا أبدا. اه ساعات بتبقي رخم شويه نونو كده يعني بس علي قلبي زي العسل ❤️"
  },
  {
    date: "",
    title: "One of the happiest days of my life",
    note: "اكتر يوم فرحني اوي كان يوم الملاهي. كنت بجد مبسوطه اوي اوي واكتر يوم كانت ضحكتي من قلبي، وانك فكرت ازاي تفرحني بعد الضغط الي كنت فيه الفتره دي. واي موقف مسبتنيش ومهونتش عليك فيه ف زعلي ❤️"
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


const timeline = document.getElementById("timeline");

timeline.innerHTML = "";

milestones.forEach(item => {
  const article = document.createElement("article");

  article.innerHTML = `
    <span class="timeline-dot">♥</span>
    <div>
      ${item.date ? `<small>${item.date}</small>` : ""}
      <h3>${item.title}</h3>
      <p>${item.note}</p>
    </div>
  `;

  timeline.appendChild(article);
});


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
