
(function (root) {
  "use strict";

  const PRIORITY = ["Health", "Roads", "Schools"];

  function getRecommendation(currentShock) {
    if (
      !currentShock ||
      !PRIORITY.every(
        key =>
          Number.isFinite(currentShock[key]) &&
          currentShock[key] >= 0
      )
    ) {
      throw new Error("Invalid current shock values.");
    }

    const ranked = [...PRIORITY].sort(
      (a, b) => currentShock[b] - currentShock[a]
    );

    const highestShock = currentShock[ranked[0]];

    const percentages =
      highestShock >= 40
        ? [70, 15, 15]
        : [60, 20, 20];

    const recommendation = {
      Health: 0,
      Roads: 0,
      Schools: 0
    };

    ranked.forEach((department, index) => {
      recommendation[department] = percentages[index];
    });

    return recommendation;
  }

  root.AdvisorEngine = {
    getRecommendation
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = root.AdvisorEngine;
  }
})(typeof window !== "undefined" ? window : globalThis);
