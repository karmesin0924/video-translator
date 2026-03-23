document.addEventListener("DOMContentLoaded", () => {
  const commitInput = document.getElementById("commitInput");
  const commitOutput = document.getElementById("commitOutput");
  const copyButton = document.getElementById("copyButton");
  const resetButton = document.getElementById("resetButton");

  function trimCommitMessage() {
    // Get the raw input value
    const rawInput = commitInput.value;

    // Split the input into lines
    const lines = rawInput.split("\n");
    console.log("trimCommitMessage called");

    // Process each line:
    // 1. Split on 5+ consecutive spaces to handle git commands jammed together
    //    (e.g. "git add A     git add B" → two lines).
    //    Using 5+ avoids breaking intentional formatting like "# KEY   : value" (3 spaces).
    // 2. Trim both ends of each segment and drop empty ones
    //    (removes leading/trailing padding and blank-only lines).
    const trimmedLines = lines.flatMap((line) =>
      line
        .split(/ {5,}/)
        .map((segment) => segment.trim())
        .filter((segment) => segment !== "")
    );

    // Join the processed lines back together
    commitOutput.value = trimmedLines.join("\n");
  }

  // Event listener for input changes
  commitInput.addEventListener("input", trimCommitMessage);

  // Event listener for Copy button
  copyButton.addEventListener("click", () => {
    if (commitOutput.value) {
      navigator.clipboard
        .writeText(commitOutput.value)
        .then(() => {
          // Save original state
          const originalText = copyButton.textContent;
          const originalBackgroundColor = "#28a745"; // Explicitly set original green color

          // Change button style to "Copied" state
          copyButton.textContent = "Copied!";
          copyButton.style.backgroundColor = "#FFA500"; // Orange color

          // Revert button style after 2 seconds
          setTimeout(() => {
            copyButton.textContent = originalText;
            copyButton.style.backgroundColor = originalBackgroundColor;
          }, 500); // 2000 milliseconds = 2 seconds
        })
        .catch((err) => {
          console.error("Failed to copy text: ", err);
          alert("Failed to copy text. Please try again or copy manually.");
        });
    }
  });

  // Event listener for Reset button
  resetButton.addEventListener("click", () => {
    commitInput.value = "";
    commitOutput.value = "";
    commitInput.focus(); // Focus on the input for convenience
  });

  // Initial trim in case there's pre-filled content (though unlikely in this case)
  trimCommitMessage();
});
