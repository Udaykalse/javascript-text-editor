// Get elements
let optionsButtons = document.querySelectorAll(".option-button");
let advancedOptionsButton = document.querySelectorAll(".adv-option-button");
let fontName = document.getElementById("fontName");
let fontSizeRef = document.getElementById("fontSize");
let writingArea = document.getElementById("text-input");
let linkButton = document.getElementById("createLink");

let alignButtons = document.querySelectorAll(".align");
let spacingButtons = document.querySelectorAll(".spacing");
let formatButtons = document.querySelectorAll(".format");
let scriptButtons = document.querySelectorAll(".script");

// Font List
let fontList = [
  "Arial",
  "Verdana",
  "Times New Roman",
  "Garamond",
  "Georgia",
  "Courier New",
  "Courier"
];

// Initializer
const initializer = () => {
  // Highlighters
  highlighter(alignButtons, true);
  highlighter(spacingButtons, true);
  highlighter(formatButtons, false);
  highlighter(scriptButtons, true);

  // Populate fonts
  fontList.forEach((font) => {
    let option = document.createElement("option");
    option.value = font;
    option.innerHTML = font;
    fontName.appendChild(option);
  });

  // Populate font sizes (1-7)
  for (let i = 1; i <= 7; i++) {
    let option = document.createElement("option");
    option.value = i;
    option.innerHTML = i;
    fontSizeRef.appendChild(option);
  }

  // Default font size
  fontSizeRef.value = 3;
};

// Modify text with execCommand
const modifyText = (command, defaultUi, value) => {
  document.execCommand(command, defaultUi, value);
};

// For basic buttons
optionsButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modifyText(button.id, false, null);
  });
});

// For advanced options (selects, colors)
advancedOptionsButton.forEach((button) => {
  button.addEventListener("change", () => {
    modifyText(button.id, false, button.value);
  });
});

// Link creation with proper styling
linkButton.addEventListener("click", () => {
  let userLink = prompt("Enter a URL");
  if (userLink) {
    if (!/^https?:\/\//i.test(userLink)) {
      userLink = "http://" + userLink;
    }
    modifyText(linkButton.id, false, userLink);
    let links = writingArea.querySelectorAll("a");
    links.forEach((a) => {
      a.setAttribute("target", "_blank"); 
      a.style.cursor = "pointer";
      a.style.color = "#1a73e8";
      a.style.textDecoration = "underline";
    });
  }
});


// Highlighter function
const highlighter = (buttons, needsRemoval) => {
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (needsRemoval) {
        let alreadyActive = button.classList.contains("active");
        highlighterRemover(buttons);
        if (!alreadyActive) {
          button.classList.add("active");
        }
      } else {
        button.classList.toggle("active");
      }
    });
  });
};

const highlighterRemover = (buttons) => {
  buttons.forEach((button) => {
    button.classList.remove("active");
  });
};

// Initialize on load
window.onload = initializer;
