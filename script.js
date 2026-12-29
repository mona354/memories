
// Our memories ❤️

const START_DATE = "2026-09-26";

// Our memories timeline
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

openButton.addEventListener("click", function () {

  // Open envelope animation
  this.classList.add("open");

  // Wait for animation then show letter
  setTimeout(function () {

    const letter = document.getElementById("letter");

    letter.classList.remove("hidden");

    letter.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });

  }, 450);

  // Show other sections
  ["memories", "countdown", "dates", "footer"].forEach(function(id) {
    document.getElementById(id).classList.remove("hidden");
  });

});


// Scroll buttons
document.querySelectorAll("[data-scroll]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.scroll).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Countdown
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

// Render timeline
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

// Back to top
document.getElementById("backTop").addEventListener("click", () => {

  document.getElementById("home").scrollIntoView({
    behavior: "smooth"
  });

  openButton.classList.remove("open");

});
