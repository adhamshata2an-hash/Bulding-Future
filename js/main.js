const langSwitch = document.getElementById("langSwitch");
const title = document.getElementById("introTitle");
const desc = document.getElementById("introDesc");

let lang = "ar";

langSwitch.addEventListener("click", () => {
  lang = lang === "ar" ? "en" : "ar";

  if (lang === "en") {
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
    title.textContent = "State Projects… Not Just Numbers";
    desc.textContent =
      "Real change in roads, schools, hospitals, and a future being built.";
    document.querySelector(".switch").style.transform = "translateX(22px)";
  } else {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    title.textContent = "مشروعات الدولة… مش أرقام";
    desc.textContent =
      "دي حياة بتتغير، طرق، مدارس، مستشفيات، ومستقبل بيتبني قدام عينينا";
    document.querySelector(".switch").style.transform = "translateX(0)";
  }
});
