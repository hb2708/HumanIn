# HumanIn - LinkedIn AI Hider

**HumanIn** is a Chrome Extension designed to bring authenticity back to your professional feed. It simply and effectively removes the "Rewrite with AI" and other AI-generated content prompts from LinkedIn's interface.

## 📸 Before & After

| Before | After |
| :---: | :---: |
| <img src="assets/before.png" width="300" alt="Before: The AI Button"> | <img src="assets/after.png" width="300" alt="After: Clean Interface"> |
| *The intrusive "Rewrite with AI" button* | *Clean, distraction-free editor* |

## 🚀 Features

- **Zero configuration**: Just install and it works.
- **Language Agnostic**: Works on LinkedIn in any language (English, Spanish, French, etc.).
- **Clean UI**: Aggressively hides not just the button, but the container whitespace, leaving your post editor clean.
- **Privacy First**: No tracking, no data collection. Runs entirely locally on your browser.

## 📦 How to Install (Developer Mode)

1.  Clone or download this repository.
2.  Open Chrome and navigate to `chrome://extensions`.
3.  Toggle **Developer mode** in the top right corner.
4.  Click **Load unpacked** (top left).
5.  Select the folder where you saved `HumanIn`.

That's it! The extension is now active.

## 🤝 Feedback & Contributions

**Found another AI feature that annoys you?**

Please [open an issue](https://github.com/hb2708/HumanIn/issues) describe the component, and I will update the extension to hide it as well. I am actively looking for other relevant components to address!

## 🛠 Technical Details

- **Manifest V3**: Compliant with the latest Chrome Extension standards.
- **Permissions**:
    - `activeTab`: Required to interact with the current page.
    - `host_permissions`: Access set strictly to `https://*.linkedin.com/*`.
- **Mechanism**: Uses `MutationObserver` to watch the DOM for specific AI element classes and removes them the instant they render.

## 📄 License

This project is open source. Feel free to fork and improve!
