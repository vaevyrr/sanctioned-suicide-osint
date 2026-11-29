(() => {
  const root = document.querySelector("[data-site-search]");
  if (!root) return;
  const input = root.querySelector("#site-search-query");
  const category = root.querySelector("#site-search-category");
  const clear = root.querySelector("[data-search-clear]");
  const status = root.querySelector("[data-search-status]");
  const results = root.querySelector("[data-search-results]");
  const stopWords = new Set(["the","and","for","with","from","that","this","what","when","where","which","into","about","your","are","was","were","has","have","not"]);
  let pages = [];

  const categoryFor = (url) => {
    if (/\/(evidence|sources|claims|evidence-manifest)\//.test(url)) return "evidence";
    if (/\/(methodology|verification|reproducibility|scope)\//.test(url)) return "method";
    if (/\/(transparency|corrections|changelog|contact)\//.test(url)) return "accountability";
    if (/\/(reader-safety|privacy|accessibility|security)\//.test(url)) return "safety";
    if (/\/(report|timeline)\//.test(url)) return "investigation";
    return "publication";
  };

  const make = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  };

  const render = () => {
    const query = input.value.trim().toLocaleLowerCase();
    const terms = [...new Set(query.split(/\s+/).filter(term => term.length > 1 && !stopWords.has(term)))];
    const chosen = category.value;
    results.replaceChildren();

    if (!terms.length) {
      status.textContent = pages.length + " public pages are ready to search. Enter one or more keywords.";
      return;
    }

    const matches = pages.map(page => {
      const title = (page.title || "").toLocaleLowerCase();
      const description = (page.description || "").toLocaleLowerCase();
      const body = (page.text || "").toLocaleLowerCase();
      const section = categoryFor(page.url);
      if (chosen !== "all" && chosen !== section) return null;
      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 9;
        if (description.includes(term)) score += 5;
        if (body.includes(term)) score += 1;
      }
      if (!score) return null;
      if (terms.length > 1 && [title, description, body].some(value => value.includes(query))) score += 8;
      return { page, score, section };
    }).filter(Boolean).sort((a,b) => b.score - a.score || a.page.title.localeCompare(b.page.title));

    status.textContent = matches.length + (matches.length === 1 ? " result" : " results") + " for “" + query + "”.";
    if (!matches.length) {
      results.append(make("p","search-empty","No matching public pages. Try fewer words or change the section filter."));
      return;
    }

    const labels = {
      investigation:"Investigation",
      evidence:"Evidence & sources",
      method:"Methodology",
      accountability:"Transparency & corrections",
      safety:"Reader safety",
      publication:"Publication information"
    };
    matches.slice(0,50).forEach(({page,section}) => {
      const article = make("article","search-result");
      article.append(make("p","search-category",labels[section] || "Publication"));
      const heading = make("h2");
      const link = make("a","",page.title || "Untitled page");
      link.href = page.url;
      heading.append(link);
      article.append(heading);
      if (page.description) article.append(make("p","",page.description));
      const text = (page.text || "").replace(/\s+/g," ").trim();
      if (text) {
        const excerpt = text.length > 260 ? text.slice(0,257).trimEnd() + "…" : text;
        article.append(make("p","",excerpt));
      }
      results.append(article);
    });
    if (matches.length > 50) status.textContent += " Showing the 50 most relevant results.";
  };

  input.addEventListener("input",render);
  category.addEventListener("change",render);
  clear.addEventListener("click",() => {
    input.value = "";
    category.value = "all";
    render();
    input.focus();
  });
  document.addEventListener("keydown",event => {
    if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName)) {
      event.preventDefault();
      input.focus();
    }
  });

  fetch(root.dataset.index, { credentials:"same-origin" })
    .then(response => {
      if (!response.ok) throw new Error("Search index unavailable");
      return response.json();
    })
    .then(data => {
      pages = Array.isArray(data) ? data : [];
      render();
    })
    .catch(() => {
      status.textContent = "The search index could not be loaded. Please use the navigation and source directory instead.";
    });
})();
