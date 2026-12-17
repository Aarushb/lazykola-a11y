// Copyright (c) 2026 Aarush Bhat
// SPDX-License-Identifier: MPL-2.0
// This Source Code Form is subject to the terms of the Mozilla Public
// License, v. 2.0. If a copy of the MPL was not distributed with this
// file, You can obtain one at https://mozilla.org/MPL/2.0/.
document.addEventListener("DOMContentLoaded", function () {
  // Normalize each .entry-content block's heading outline so there are no
  // skipped levels under the surrounding template's heading context:
  //   - Blog feed (.postindex): post titles are <h2> -> content starts at <h3>
  //   - Single post/page with visible <h1> title -> content starts at <h2>
  //   - Single post/page with visible <h2> title -> content starts at <h3>
  //   - Page with hidetitle: True (empty <header>) -> content starts at <h1>
  document.querySelectorAll(".entry-content").forEach(function (container) {
    var targetFloor = 1;
    if (container.closest(".postindex")) {
      targetFloor = 3;
    } else {
      var article = container.closest("article");
      if (article) {
        if (article.querySelector("header h1")) {
          targetFloor = 2;
        } else if (article.querySelector("header h2")) {
          targetFloor = 3;
        }
      }
    }

    var headings = Array.prototype.slice.call(
      container.querySelectorAll("h1, h2, h3, h4, h5, h6")
    );
    if (headings.length === 0) return;

    var minLevel = Math.min.apply(
      null,
      headings.map(function (h) {
        return parseInt(h.tagName.charAt(1), 10);
      })
    );

    var offset = targetFloor - minLevel;
    if (offset === 0) return;

    headings.forEach(function (h) {
      var currentLevel = parseInt(h.tagName.charAt(1), 10);
      var newLevel = Math.min(6, Math.max(1, currentLevel + offset));
      if (newLevel === currentLevel) return;

      var replacement = document.createElement("h" + newLevel);
      Array.prototype.forEach.call(h.attributes, function (attr) {
        replacement.setAttribute(attr.name, attr.value);
      });
      while (h.firstChild) {
        replacement.appendChild(h.firstChild);
      }
      h.parentNode.replaceChild(replacement, h);
    });
  });
});
