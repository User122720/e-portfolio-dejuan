window.PortfolioSections = window.PortfolioSections || {};

window.PortfolioSections.courseGrades = function () {
  const courses = window.PortfolioData.coursework.map(function (course) {
    return `
      <article class="card grade-card">
        <p class="card-kicker">${course.code}</p>
        <h2>${course.course}</h2>
        <p class="grade-code">${course.code}</p>
        <p>${course.description}</p>
        <p class="smallprint">Detailed grades and course files are not included in this public site.</p>
      </article>
    `;
  }).join("");

  return `
    <div class="attribute-header">
      <div class="page-wrap">
        <p class="eyebrow">Coursework</p>
        <h1>Coursework</h1>
        <p>Selected areas of study and project experience.</p>
      </div>
    </div>
    <section class="page-wrap content-section">
      <div class="grid grade-grid">${courses}</div>
    </section>
  `;
};
