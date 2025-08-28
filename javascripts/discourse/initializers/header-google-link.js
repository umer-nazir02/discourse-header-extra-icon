import { apiInitializer } from "discourse/lib/api";

export default apiInitializer("1.15.0", (api) => {
  console.log("[Header Google Link] API Initializer starting...");
  console.log("[Header Google Link] API version:", api.version);

  // Function to add Google button to header icons
  function addGoogleButton() {
    console.log(
      "[Header Google Link] Adding Google button via DOM manipulation"
    );

    // Remove existing button if present
    const existingButton = document.querySelector("#google-header-btn");
    if (existingButton) {
      existingButton.remove();
    }

    // Find the header icons list
    const headerIcons = document.querySelector(".d-header-icons");
    if (!headerIcons) {
      console.log("[Header Google Link] Header icons not found");
      return;
    }

    // Create the list item (matching existing header icon pattern)
    const listItem = document.createElement("li");
    listItem.id = "google-header-btn";
    listItem.className = "header-dropdown-toggle google-header-link";

    // Create the button (exact copy of hamburger button structure)
    const button = document.createElement("button");
    button.className = "btn no-text btn-icon icon btn-flat";
    button.id = "google-link-button";
    button.title = "Google";
    button.setAttribute("aria-label", "Google");
    button.setAttribute("aria-haspopup", "true");
    button.type = "button";

    // Use direct custom SVG
    button.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" class="fa d-icon svg-icon svg-string" aria-hidden="true" style="width: 1.2em; height: 1.2em;"><!--!Font Awesome Free v7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc.--><path fill="#3f73c5" d="M320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320C64 461.4 178.6 576 320 576zM320 240C302.3 240 288 254.3 288 272C288 285.3 277.3 296 264 296C250.7 296 240 285.3 240 272C240 227.8 275.8 192 320 192C364.2 192 400 227.8 400 272C400 319.2 364 339.2 344 346.5L344 350.3C344 363.6 333.3 374.3 320 374.3C306.7 374.3 296 363.6 296 350.3L296 342.2C296 321.7 310.8 307 326.1 302C332.5 299.9 339.3 296.5 344.3 291.7C348.6 287.5 352 281.7 352 272.1C352 254.4 337.7 240.1 320 240.1zM288 432C288 414.3 302.3 400 320 400C337.7 400 352 414.3 352 432C352 449.7 337.7 464 320 464C302.3 464 288 449.7 288 432z"/></svg>      <span aria-hidden="true">
          ​
        </span>`;

    // Add click handler
    button.addEventListener("click", () => {
      console.log("[Header Google Link] Button clicked, opening HobbyDB help");
      window.open("https://help.hobbydb.com/support/solutions/articles/36000563481-the-hobbydb-forum", "_blank");
    });

    // Append button to list item
    listItem.appendChild(button);

    // Insert before the search button (first icon)
    const searchButton = headerIcons.querySelector(".search-dropdown");
    if (searchButton) {
      headerIcons.insertBefore(listItem, searchButton);
      console.log("[Header Google Link] Button added before search icon");
    } else {
      headerIcons.appendChild(listItem);
      console.log("[Header Google Link] Button added at end of header icons");
    }
  }

  // Add button when DOM is ready
  api.onPageChange(() => {
    console.log("[Header Google Link] Page changed, adding button");
    setTimeout(addGoogleButton, 100);
  });

  // Also try adding immediately
  setTimeout(addGoogleButton, 1000);

  console.log("[Header Google Link] API Initializer completed");
});
