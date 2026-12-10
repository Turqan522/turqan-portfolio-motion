"use strict";

const github = "https://github.com/Turqan522";
const pages = "https://turqan522.github.io";
const groups = {
  all: "Hamısı",
  hack: "Hackathon",
  data: "Data & ML",
  web: "Veb",
  concept: "Konsept"
};
const notebooks = [
  ["AI istifadəsi və təsiri", "AI_Usage_and_Impact_on_Students_and_Professionals"],
  ["Alzheimer və sağlam qocalma", "Alzheimer_Disease_and_Healthy_Aging_Data_In_US"],
  ["Bank müştərilərinin itkisi", "Bank_Customer_Churn_Prediction"],
  ["Qərar ağacları", "DecisionTrees"],
  ["Ensemble Learning metodları", "Ensamble_Learning_Methods"],
  ["Qida çatdırılma vaxtları", "Food_Delivery_Times"],
  ["Maşın öyrənməsinə giriş", "Introduction_to_ML"],
  ["Iris · SVM və SVC", "Iris_dataset_for_SVM,SVC"],
  ["Lasso, Ridge və ElasticNet", "Lasso,Ridge,ElasticNet_"],
  ["Xətti reqressiya", "LinearRegression"],
  ["Tələbələrdə depressiya məlumatları", "Student_Depression_Dataset"],
  ["Telekom müştərilərinin itkisi", "Telco_Customer_Churn"],
  ["Titanic məlumat dəsti", "Titanik_Dataset_csv"],
  ["Nəzarətsiz öyrənmə", "Unsupervised_Learning"],
  ["Alzheimer xəstəliyi məlumatları", "alzheimers_disease_data"],
  ["Elektron ticarət məlumatları", "eCommerce_dataset_csv"],
  ["London velosiped paylaşımı", "london_bike_sharing_dataset"],
  ["Matplotlib ilə vizuallaşdırma", "matplotlip"],
  ["Mobil telefon məlumatları", "mobiles1_csv"],
  ["Tələbələrin imtahan nəticələri", "student_exam_performance"],
  ["Təlim və test bölgüsü", "test_split"],
  ["Zomato restoran məlumatları", "zomato_dataset"]
];
const projects = [
  {
    id: "cvmatch", name: "CVMatch AI", group: "hack", repo: "CvMatch-Ai", demo: pages + "/CvMatch-Ai/",
    label: "4-cü yer · TechConnect 2026", art: "cv",
    summary: "CV-ni vakansiya tələbləri ilə müqayisə edir, uyğunluq balını izah edir və çatışmayan bacarıqları göstərir.",
    detail: "Ctrl+Connect komandasının lideri kimi layihənin hazırlanmasını və təqdimatını koordinasiya etdim. React və TypeScript ilə hazırlanmış statik demo PDF, DOCX və TXT fayllarını brauzerdə oxuyur. Uyğunluq balı bacarıq, təcrübə, təhsil və sertifikatlara verilən çəkilər əsasında hesablanır. LLM inteqrasiyası üçün ayrıca backend nəzərdə tutulub.",
    tags: "React TypeScript Tailwind ATS NLP Ctrl+Connect CV"
  },
  {
    id: "urban", name: "Urban Crisis & Crowd Evacuation Engine", group: "web", repo: "Urban-Main",
    demo: pages + "/Urban-Main/", label: "Simulyasiya · Urban-Main", art: "urban",
    summary: "SOS, sığınacaqların doluluğu və təxliyə marşrutlarını bir simulyasiyada birləşdirən veb prototip.",
    detail: "Vətəndaş interfeysi açıq sığınacaqları və piyada marşrutlarını göstərir. Dispetçer paneli SOS bildirişlərini, məntəqələrin doluluğunu və briqadaların vəziyyətini izləmək üçündür. Məntəqələr, yollar və SOS hadisələri simulyasiya məlumatları ilə işləyir.",
    tags: "PWA Cloudflare dispetçer şəhər təxliyə"
  },
  {
    id: "smartflow", name: "SmartFlowAI", group: "hack", label: "Finalçı · Digital Challenge 2026", art: "flow",
    summary: "Nəqliyyat sıxlığının təhlili əsasında marşrut və avtobus bölgüsü üzrə qərarları dəstəkləyən hackathon prototipi.",
    detail: "Digital Challenge Azerbaijan 2026-da proqramlaşdırma istiqamətində komandaya rəhbərlik etdim. 24 saat ərzində prototip hazırlayıb təqdim etdik və 27 komanda arasından finala yüksələn 15 komandadan biri olduq.",
    tags: "nəqliyyat sıxlıq marşrut avtobus"
  },
  {
    id: "ml", name: "Machine Learning", group: "data", repo: "MachineLearning", notebooks: true,
    summary: notebooks.length + " Jupyter notebook-u. Məlumat analizi, reqressiya, təsnifat və model qiymətləndirmə məşqləri.",
    detail: "Div Academy-də öyrəndiyim metodları real məlumat dəstləri üzərində məşq edirəm. Notebook-ları GitHub-da birbaşa aça bilərsiniz.",
    tags: "EDA Python Jupyter Pandas NumPy scikit-learn " + notebooks.flat().join(" ")
  },
  {
    id: "world-cup", name: "Dünya Çempionatı 2026", group: "web", repo: "Dunya_Cempionati_texminleri_2026",
    demo: pages + "/Dunya_Cempionati_texminleri_2026/",
    summary: "2026 Dünya Çempionatı üçün statistika və proqnozları göstərən veb səhifə.",
    tags: "World Cup football futbol"
  },
  {
    id: "well", name: "Intelligent Analysis of Well Performance", group: "concept", label: "Layihə təklifi · SOCAR Hackathon",
    summary: "Quyuların performansını əməliyyat məlumatları əsasında təhlil etmək üçün layihə ideyası.",
    tags: "SOCAR quyu neft data"
  },
  {
    id: "handi", name: "Handi AI", group: "concept",
    label: "Computer Vision",
    summary: "Əl hərəkətlərinin tanınması mövzusunda kompüter görməsi layihəsi.",
    tags: "Handi AI gesture recognition"
  },
  {
    id: "quiz", name: "Frontend Quiz", group: "web", repo: "Quiz_App", demo: pages + "/Quiz_App/",
    summary: "Frontend mövzuları üzrə sualları olan brauzer viktorinası.",
    tags: "HTML CSS JavaScript Quiz_App"
  },
  {
    id: "digitalbank", name: "DigitalBank Landing Page", group: "web", repo: "FF-Veb_Proqramlasirma",
    demo: pages + "/FF-Veb_Proqramlasirma/",
    summary: "Rəqəmsal bankçılıq mövzusunda HTML və CSS ilə hazırlanmış təqdimat səhifəsi."
  },
  {
    id: "freefire", name: "FF Web", group: "web", repo: "FF_WEb",
    summary: "Free Fire mövzulu səhifəni və DigitalBank veb məşqini saxlayan HTML/CSS repozitoriyası."
  },
  {
    id: "novruz", name: "Novruz Bayramı Təbriki", group: "web", repo: "novruz-bayrami-tebriki",
    summary: "Novruz bayramı üçün hazırlanmış HTML təbrik səhifəsi."
  },
  {
    id: "previous", name: "Turqan Portfolio", group: "web", repo: "Turqan_portfolio", demo: pages + "/Turqan_portfolio/",
    summary: "Layihələrimi, bacarıqlarımı və nailiyyətlərimi təqdim etdiyim əvvəlki şəxsi veb sayt."
  },
  {
    id: "python", name: "PythonProject", group: "data", label: "Özəl repozitoriya",
    summary: "Python və CSV məlumatları ilə işləmək üçün məşq layihəsi."
  }
];

const select = selector => document.querySelector(selector);
const make = (tag, className, content) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
};

function externalLink(label, url, className = "button button-small") {
  const link = make("a", className, label);
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}


function notebookList(items) {
  const list = make("ul", "notebooks");
  for (const [name, file] of items) {
    const item = make("li");
    const path = github + "/MachineLearning/blob/main/" + encodeURIComponent(file + ".ipynb");
    item.append(externalLink(name, path, "notebook-link"));
    list.append(item);
  }
  return list;
}

const dialog = select("#details");
function openDetails(project) {
  select("#dialog-category").textContent = project.label || groups[project.group];
  select("#dialog-title").textContent = project.name;
  select("#dialog-description").textContent = project.detail || project.summary;
  const extra = select("#dialog-extra");
  extra.replaceChildren();
  if (project.notebooks) {
    extra.append(notebookList(notebooks));
  }
  select("#dialog-links").replaceChildren(...projectLinks(project));
  dialog.showModal();
  dialog.scrollTop = 0;
}
select("#close-details").addEventListener("click", () => dialog.close());

function projectLinks(project) {
  const links = [];
  if (project.demo) links.push(externalLink("Canlı demo", project.demo));
  if (project.repo) links.push(externalLink("GitHub", github + "/" + project.repo));
  return links;
}

function renderProject(project) {
  const card = make("article", "catalog-card");
  const heading = make("h3", "", project.name);
  const description = make("p", "", project.summary);
  const actions = make("div", "actions");
  const links = projectLinks(project);
  actions.append(...links);
  if (project.detail || project.notebooks) {
    const button = make("button", "button button-small", project.notebooks ? "Notebook-lar" : "Ətraflı");
    button.type = "button";
    button.setAttribute("aria-label", (project.notebooks ? "Notebook-lar" : "Ətraflı") + " — " + project.name);
    button.addEventListener("click", () => openDetails(project));
    actions.append(button);
  }
  card.append(make("p", "kicker", project.label || groups[project.group]), heading, description);
  if (actions.childElementCount) card.append(actions);
  return card;
}

select("#stat-notebooks").textContent = notebooks.length;

const catalog = select("#catalog");
const query = select("#query");
const filterBar = select("#filters");
let activeGroup = "all";

function normalize(value) {
  return value.toLocaleLowerCase("az").replaceAll("ı", "i").replaceAll("ə", "e").normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function renderCatalog() {
  const terms = normalize(query.value.trim()).split(/\s+/);
  const matches = projects.filter(project => {
    const text = normalize([project.name, project.repo, project.summary, project.tags, project.label, groups[project.group]].join(" "));
    return (activeGroup === "all" || activeGroup === project.group) && terms.every(term => text.includes(term));
  });
  catalog.replaceChildren(...matches.map(project => renderProject(project)));
  select("#result-count").textContent = matches.length + " layihə";
  select("#empty").hidden = matches.length > 0;
}

for (const [group, label] of Object.entries(groups)) {
  const button = make("button", "filter", label);
  button.type = "button";
  button.setAttribute("aria-pressed", String(group === activeGroup));
  button.addEventListener("click", () => {
    activeGroup = group;
    for (const filter of filterBar.children) filter.setAttribute("aria-pressed", String(filter === button));
    renderCatalog();
  });
  filterBar.append(button);
}
query.addEventListener("input", renderCatalog);
renderCatalog();
