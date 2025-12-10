/**
 * HumanIn - Content Script
 * 
 * Monitors the LinkedIn DOM for AI-generated content features and removes them.
 * Focuses on targeting the "Rewrite with AI" button and its container to prevent layout gaps.
 */

// --- Configuration ---
const HIDDEN_CLASS = "humanin-hidden";

/**
 * Selectors for AI features.
 * We prioritize the container selectors to ensure we remove the entire element
 * and avoid leaving residual whitespace in the UI.
 */
const TARGET_SELECTORS = [
    '.share-creation-state__writing-assistant-container--premium', // Primary Container (fixes whitespace issues)
    '.share-creation-state__writing-assistant-premium-button',     // The Button itself
    '[data-test-icon="signal-ai-small"]',                          // The Icon SVG (robust, language-agnostic)
    '.share-creation-state__writing-assistant-premium-button-icon' // Alternate class for the icon
];

// --- Core Logic ---

/**
 * Checks if a given DOM node matches our target selectors.
 * @param {Node} node - The DOM node to check.
 * @returns {boolean} - True if the node matches an AI element.
 */
function isAIElement(node) {
    if (node.nodeType !== Node.ELEMENT_NODE) return false;
    return node.matches(TARGET_SELECTORS.join(','));
}

/**
 * Hides the specified element by applying a CSS class.
 * It intelligently looks for the best parent container to hide to ensure a clean layout.
 * @param {Element} element - The hidden target found.
 */
function hideElement(element) {
    // Default to hiding the element itself
    let targetToHide = element;

    // Optimization: Always try to find the root container ("li") 
    // This handles cases where we detect the button or icon first but want to remove the wrapper.
    const container = element.closest('.share-creation-state__writing-assistant-container--premium');
    if (container) {
        targetToHide = container;
    } else {
        // Fallback: If the specific class is missing, try generic carousel wrapper
        const carouselItem = element.closest('.artdeco-carousel__item');
        if (carouselItem) targetToHide = carouselItem;
    }

    // Prevent redundant processing
    if (targetToHide.classList.contains(HIDDEN_CLASS)) return;

    targetToHide.classList.add(HIDDEN_CLASS);
}

/**
 * Processes a single node (and its children) to check for AI elements.
 * @param {Node} node - The DOM node to process.
 */
function processNode(node) {
    // 1. Direct Match: Check if the node itself is what we want to hide
    if (isAIElement(node)) {
        hideElement(node);
        return;
    }

    // 2. Deep Scan: efficient query for selectors within the node
    // Important: Only run querySelectorAll on Element nodes (avoids Text node errors)
    if (node.nodeType === Node.ELEMENT_NODE) {
        const matches = node.querySelectorAll(TARGET_SELECTORS.join(','));
        matches.forEach(match => hideElement(match));
    }
}

// --- Observer ---

const observerCallback = (mutationsList) => {
    for (const mutation of mutationsList) {
        if (mutation.type === 'childList') {
            // Process all new nodes added to the DOM
            mutation.addedNodes.forEach(addedNode => {
                processNode(addedNode);
            });
        }
    }
};

// Start observing the entire document body for changes
const observer = new MutationObserver(observerCallback);
const config = { childList: true, subtree: true };

// Initial run: Scan the DOM immediately in case the extension loaded after the page
processNode(document.body);

observer.observe(document.body, config);

// console.log("[HumanIn] Extension active."); // Minimal logging for production
