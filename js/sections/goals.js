window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.goals = function () {
  const goals = [
    ["Master’s in Artificial Intelligence", "Further studies in AI at a reputable university."],
    ["Work in AI and Machine Learning", "Join a company where I can apply machine learning to real problems."],
    ["Lead Intelligent Systems Projects", "Long-term goal of guiding the design and development of intelligent systems."]
  ];
  const cards = goals.map(function (goal) {
    return `<article class="card goal-card"><h3>${goal[0]}</h3><p>${goal[1]}</p></article>`;
  }).join("");

  return `
    <section class="page-wrap content-section" aria-labelledby="goals-heading">
      <h2 class="section-heading" id="goals-heading">Goals</h2>
      <div class="grid">${cards}</div>
    </section>
  `;
};
