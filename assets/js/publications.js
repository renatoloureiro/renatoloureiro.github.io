// "Bib" buttons: show or hide the BibTeX entry of a publication.
document.querySelectorAll("[data-bibtex]").forEach((button) => {
  const entry = button.closest("li").querySelector(".bibtex");
  button.addEventListener("click", () => {
    entry.hidden = !entry.hidden;
    button.setAttribute("aria-expanded", String(!entry.hidden));
  });
});

// Filter box on the publications page: every typed word has to match.
const filter = document.getElementById("publication-filter");
filter?.addEventListener("input", () => {
  const words = filter.value.toLowerCase().split(/\s+/);

  document.querySelectorAll(".year").forEach((year) => {
    const papers = [...year.querySelectorAll(".publications > li")];
    papers.forEach((paper) => {
      const text = paper.textContent.toLowerCase();
      paper.hidden = !words.every((word) => text.includes(word));
    });
    year.hidden = papers.every((paper) => paper.hidden);
  });
});
