import { getPageItems } from "./pagination";

export interface Column {
  key: string;
  label: string;
  sortable?: boolean;
}

export interface DataTableOptions {
  columns: Column[];
  rows: Record<string, string | number>[];
  pageSize: number;
}

/** Spec: README.md, part 2. */
export function createDataTable(
  root: HTMLElement,
  options: DataTableOptions,
): { destroy(): void } {
  const { columns, rows, pageSize } = options;

  let page = 1;
  let sortKey: string | null = null;
  let sortDir: "none" | "ascending" | "descending" = "none";

  const container = document.createElement("div");

  root.appendChild(container);

  // ── 2. Derived data ──
  function sortedRows() {
    // 'none' → return rows (original order)
    // else → [...rows].sort(...)  ← copy! numbers: a - b, strings: String(a).localeCompare(String(b))
    //        flip the sign for 'descending'
    if (sortDir === "none") {
      return rows;
    } else {
      return [...rows].sort((item1, item2) => {
        const col1 = item1[sortKey];
        const col2 = item2[sortKey];

        if (sortDir === "ascending") {
          if (typeof col1 === "number") return col1 - col2;
          return String(col1).localeCompare(String(col2));
        } else {
          if (typeof col1 === "number") return col2 - col1;
          return String(col2).localeCompare(String(col1));
        }
      });
    }
  }

  // ── 3. Small builders: each returns an element ──
  function buildHead(): HTMLTableSectionElement {
    // <thead><tr> one <th scope="col"> per column
    // sortable → th.setAttribute('aria-sort', key === sortKey ? sortDir : 'none')
    //            + <button data-sort="{key}">{label}</button>
    // not sortable → just th.textContent = label (no aria-sort, no button)
    const tHead = document.createElement("thead");
    const tr = document.createElement("tr");

    for (const col of columns) {
      const { key, label, sortable } = col;

      const th = document.createElement("th");
      if (sortable) {
        const buttonEl = document.createElement("button");
        th.setAttribute("aria-sort", key === sortKey ? sortDir : "none");
        buttonEl.setAttribute("data-sort", key);
        buttonEl.setAttribute(
          "data-sortdir",
          key === sortKey ? sortDir : "none",
        );
        buttonEl.textContent = label;
        th.appendChild(buttonEl);
      } else {
        th.textContent = label;
      }
      tr.appendChild(th);
    }
    tHead.appendChild(tr);

    return tHead;
  }
  function buildBody(visible): HTMLTableSectionElement {
    const body = document.createElement("tbody");
    if (!visible || visible.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.setAttribute("colSpan", `${columns.length}`);
      td.textContent = "No data";
      tr.appendChild(td);
      body.appendChild(tr);

      return body;
    } else {
      for (const row of visible) {
        const tr = document.createElement("tr");
        for (const colKey in row) {
          const td = document.createElement("td");

          td.textContent = String(row[colKey]);
          tr.appendChild(td);
        }
        body.appendChild(tr);
      }

      return body;
    }

    // no rows at all → one <tr><td colSpan={columns.length}>No data</td></tr>
    // else one <tr> per row, one <td> per column, td.textContent = String(row[col.key])
  }

  function buildNav(totalPages: number): HTMLElement {
    // <nav aria-label="Pagination">
    //   <button data-page={page-1} disabled={page===1}>Previous</button>
    //   for each item of getPageItems(page, totalPages):
    //       '…' → <span>…</span>
    //       n   → <button data-page={n}>{n}</button>, aria-current="page" if n === page
    //   <button data-page={page+1} disabled={page===totalPages}>Next</button>

    const pageItems = getPageItems(page, totalPages);
    const navItem = document.createElement("nav");
    navItem.setAttribute("aria-label", "Pagination");
    const leftBtnEl = document.createElement("button");
    leftBtnEl.setAttribute("data-page", `${page - 1}`);
    if (page === 1) leftBtnEl.setAttribute("disabled", "true");
    leftBtnEl.textContent = "Previous";

    navItem.appendChild(leftBtnEl);

    for (const item of pageItems) {
      if (item === "…") {
        const spanEl = document.createElement("span");
        spanEl.textContent = "…";
        navItem.appendChild(spanEl);
      } else {
        const btnEl = document.createElement("button");

        btnEl.setAttribute("data-page", `${item}`);
        btnEl.textContent = `${item}`;
        if (item === page) {
          console.log("hello");
          btnEl.setAttribute("aria-current", "page");
        }
        navItem.appendChild(btnEl);
      }
    }
    const rightBtnEL = document.createElement("button");
    rightBtnEL.setAttribute("data-page", `${page + 1}`);
    if (page === totalPages) rightBtnEL.setAttribute("disabled", "true");
    rightBtnEL.textContent = "Next";

    navItem.appendChild(rightBtnEL);

    return navItem;
  }

  // ── 4. One render: rebuild everything from state ──
  function render() {
    const data = sortedRows();
    console.log(sortDir, sortKey);
    const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
    const visible = data.slice((page - 1) * pageSize, page * pageSize);
    const table = document.createElement("table");
    const thead = buildHead();
    const tbody = buildBody(visible);
    const nav = buildNav(totalPages);

    table.appendChild(thead);
    table.appendChild(tbody);
    const divContainer = document.createElement("div");

    divContainer.appendChild(table);
    divContainer.appendChild(nav);

    // table = <table> + buildHead() + buildBody(visible)
    // summary = <p>: data.length ? `Showing ${from}–${to} of ${data.length}` : 'Showing 0 of 0'
    // nav only if data.length > 0
    container.replaceChildren(divContainer);
  }

  // ── 5. One listener for every button (event delegation) ──
  function onClick(e: Event) {
    const btn = (e.target as HTMLElement).closest("button");

    if (!btn) return;
    if (btn.dataset.sort) {
      // same column → cycle: none → ascending → descending → none
      // other column → sortKey = it, sortDir = 'ascending'
      // sorting always resets page = 1
      const dirs = ["none", "ascending", "descending"];
      const { sort, sortdir } = btn.dataset;

      if (sort === sortKey) {
        sortDir =
          dirs[(dirs.findIndex((item) => item === sortdir) + 1) % dirs.length];
        sortKey = sort;
        page = 1;
      } else {
        sortDir = "ascending";
        sortKey = sort;
        page = 1;
      }
    } else if (btn.dataset.page) {
      page = Number(btn.dataset.page);
    }
    render();
  }
  container.addEventListener("click", onClick);

  render();

  return {
    destroy() {
      // remove the listener, remove the container
    },
  };
}
