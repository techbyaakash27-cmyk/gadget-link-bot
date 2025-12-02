// Replace this with your Google Sheets Published URL
const SHEET_URL = 'YOUR_GOOGLE_SHEETS_PUBLISHED_URL_HERE';

// For demo - Hardcoded fallback data
const demoProducts = {
    'gr0': {
        name: 'Wireless Earbuds Pro',
        link: 'https://amzn.to/3xXxXxX'
    },
    'gr1': {
        name: 'Smart Watch Series 5',
        link: 'https://amzn.to/3yYyYyY'
    },
    'gr2': {
        name: '10000mAh Power Bank',
        link: 'https://amzn.to/3zZzZzZ'
    },
    'phone1': {
        name: 'iPhone Case',
        link: 'https://amzn.to/4aAaAaA'
    },
    'watch3': {
        name: 'Fitness Tracker',
        link: 'https://amzn.to/4bBbBbB'
    }
};

function addMessage(text, isUser = false) {
    const chatBox = document.getElementById('chatBox');
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const messageHTML = `
        <div class="message ${isUser ? 'user-message' : 'bot-message'}">
            <div class="message-content">
                ${!isUser ? '<i class="fas fa-robot"></i>' : ''}
                <div class="text">${text}</div>
                ${isUser ? '<i class="fas fa-user"></i>' : ''}
            </div>
            <div class="time">${time}</div>
        </div>
    `;
    
    chatBox.innerHTML += messageHTML;
    chatBox.scrollTop = chatBox.scrollHeight;
}

function showProduct(product) {
    const chatBox = document.getElementById('chatBox');
    
    const productHTML = `
        <div class="product-link">
            <h4><i class="fas fa-gift"></i> ${product.name}</h4>
            <p>Here's your exclusive link:</p>
            <a href="${product.link}" target="_blank" id="affiliateLink">
                ${product.link}
            </a>
            <button class="copy-btn" onclick="copyToClipboard('${product.link}')">
                <i class="far fa-copy"></i> Copy Link
            </button>
            <p style="margin-top: 10px; font-size: 12px; color: #666;">
                <i class="fas fa-external-link-alt"></i> Link will open in new tab
            </p>
        </div>
    `;
    
    chatBox.innerHTML += productHTML;
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function findProduct() {
    const userInput = document.getElementById('userInput');
    const code = userInput.value.trim().toLowerCase();
    const loading = document.getElementById('loading');
    
    if (!code) {
        alert('Please enter a product code!');
        return;
    }
    
    // Show user message
    addMessage(`Find: ${code}`, true);
    
    // Show loading
    loading.style.display = 'block';
    
    // Clear input
    userInput.value = '';
    
    // Small delay for UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    // Hide loading
    loading.style.display = 'none';
    
    // Check in demo data (replace with Google Sheets fetch)
    if (demoProducts[code]) {
        addMessage(`✅ Found: ${demoProducts[code].name}`);
        showProduct(demoProducts[code]);
    } else {
        addMessage(`❌ Product code "${code}" not found.`);
        addMessage(`Try one of these: <code>gr0</code>, <code>gr1</code>, <code>gr2</code>, <code>phone1</code>, <code>watch3</code>`);
    }
}

// Function to fetch from Google Sheets (Advanced - Optional)
async function fetchFromGoogleSheets(code) {
    try {
        // This requires CORS proxy for free hosting
        const proxyUrl = 'https://api.allorigins.win/raw?url=';
        const response = await fetch(proxyUrl + encodeURIComponent(SHEET_URL));
        const html = await response.text();
        
        // Parse HTML table (simple method)
        // Note: For production, use Google Sheets API (free tier available)
        
        return null; // Return null to use demo data
    } catch (error) {
        console.error('Error fetching from Google Sheets:', error);
        return null;
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Link copied to clipboard!');
    });
}

// Allow Enter key to submit
document.getElementById('userInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        findProduct();
    }
});

// Auto-focus on input
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('userInput').focus();
});