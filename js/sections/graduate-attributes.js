window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.graduateAttributes = function () {
  const cards = window.PortfolioData.graduateAttributes.map(function (attribute) {
    return `
      <article class="card">
        <p class="card-kicker">Graduate Attribute</p>
        <h3>${attribute.title}</h3>
        <p>${attribute.description}</p>
        <p class="smallprint">${attribute.artifacts.length} course entries in the checklist</p>
        <a class="evidence-link" href="#${attribute.id}">View target artifacts →</a>
      </article>
    `;
  }).join("");

  return `
    <div class="attribute-header">
      <div class="page-wrap">
        <p class="eyebrow">Portfolio Framework</p>
        <h1>Graduate Attributes</h1>
        <p>Evidence is organized under the attributes demonstrated in the Computer Science program. The listed course-to-attribute groupings are a working guide and should be confirmed with instructors.</p>
      </div>
    </div>
    <section class="page-wrap content-section">
      <div class="grid">${cards}</div>
      <p class="notice"><strong>Evidence status:</strong> Course entries are pending until an artifact is uploaded or linked. Only the provided coursework files are currently available under <a href="#activities">Activities</a> and <a href="#coursework">Coursework</a>.</p>
    </section>
  `;
};
