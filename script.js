// Static starter values. Update only after verifying the figures against account records.
const VERIFIED_NET_TOTAL = 0;
const VERIFIED_CONTRIBUTORS = 0;

document.getElementById("total-raised").textContent =
  VERIFIED_NET_TOTAL.toLocaleString("en-US", { style: "currency", currency: "USD" });
document.getElementById("contributors").textContent =
  VERIFIED_CONTRIBUTORS.toLocaleString("en-US");
document.getElementById("year").textContent = new Date().getFullYear();

const shareButton = document.getElementById("share-button");
const shareFeedback = document.getElementById("share-feedback");

shareButton.addEventListener("click", async () => {
  const shareData = {
    title: "The $1 Experiment",
    text: "What if everyone gave just $1? One person. One dollar. No limit.",
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(window.location.href);
      shareFeedback.textContent = "Link copied.";
    } else {
      shareFeedback.textContent = "Copy this page's address from your browser to share it.";
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      shareFeedback.textContent = "You can copy this page's address from your browser to share it.";
    }
  }
});
