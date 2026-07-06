// EchoTik Region Auto Selector - Final Working Version
(function() {
    'use strict';
    
    console.log('🔍 EchoTik Region Manager Active - v3');
    
    // Function to extract region code from various sources
    function extractRegionCode(element) {
        // Try data attributes
        if (element.dataset && element.dataset.region) {
            return element.dataset.region;
        }
        if (element.dataset && element.dataset.value) {
            return element.dataset.value;
        }
        
        // Try href attribute for links
        const href = element.getAttribute('href');
        if (href) {
            // Match patterns like ?region=US or /country/US
            const match = href.match(/region=([A-Z]{2})/i) || href.match(/\/([A-Z]{2})\/?$/);
            if (match) return match[1].toUpperCase();
        }
        
        // Try text content matching
        const text = element.textContent.trim();
        const regionMap = {
            'United States': 'US',
            'United Kingdom': 'UK',
            'Pakistan': 'PK',
            'India': 'IN',
            'Canada': 'CA',
            'Australia': 'AU',
            'Germany': 'DE',
            'France': 'FR',
            'Spain': 'ES',
            'Italy': 'IT',
            'Brazil': 'BR',
            'Mexico': 'MX',
            'Japan': 'JP',
            'China': 'CN',
            'South Korea': 'KR',
            'Singapore': 'SG',
            'Malaysia': 'MY',
            'Thailand': 'TH',
            'Vietnam': 'VN',
            'Indonesia': 'ID',
            'Philippines': 'PH',
            'Global': 'GLOBAL'
        };
        
        // Check if text matches any region name
        for (const [name, code] of Object.entries(regionMap)) {
            if (text.includes(name)) {
                return code;
            }
        }
        
        // Try to match 2-letter country codes in text
        const codeMatch = text.match(/\b([A-Z]{2})\b/);
        if (codeMatch) {
            return codeMatch[1];
        }
        
        return null;
    }
    
    // Function to set region
    function setRegion(regionCode) {
        console.log('🌍 Setting region to:', regionCode);
        
        // Set cookie
        const expires = new Date();
        expires.setFullYear(expires.getFullYear() + 2);
        
        document.cookie = `region=${regionCode}; path=/; domain=echotik.live; expires=${expires.toUTCString()}; SameSite=Lax`;
        document.cookie = `region=${regionCode}; path=/; domain=.echotik.live; expires=${expires.toUTCString()}; SameSite=Lax`;
        
        // Send message to background script to save preference
        chrome.runtime.sendMessage({
            action: 'setRegion',
            region: regionCode
        }, (response) => {
            if (response && response.success) {
                console.log('✅ Region preference saved to storage');
            }
        });
        
        // Also save to localStorage as backup
        try {
            localStorage.setItem('userSelectedRegion', regionCode);
            localStorage.setItem('selectedRegion', regionCode);
        } catch(e) {
            console.log('LocalStorage not available');
        }
        
        console.log('✅ Region cookie set successfully');
        
        // Reload after delay
        setTimeout(() => {
            console.log('🔄 Reloading page to apply region change...');
            window.location.reload();
        }, 500);
    }
    
    // Main click handler
    function handleClick(e) {
        const target = e.target;
        
        // Find the clickable element (could be nested)
        const clickedElement = target.closest('button') || 
                              target.closest('a') || 
                              target.closest('[role="button"]') ||
                              target.closest('div[class*="region"]') ||
                              target.closest('li') ||
                              target;
        
        if (!clickedElement) return;
        
        // Check if this looks like a region selector
        const text = clickedElement.textContent || '';
        const className = clickedElement.className || '';
        const id = clickedElement.id || '';
        
        // Keywords that indicate this might be a region selector
        const regionKeywords = ['region', 'country', 'global', 'Select Region'];
        const hasRegionKeyword = regionKeywords.some(keyword => 
            text.toLowerCase().includes(keyword.toLowerCase()) ||
            className.toLowerCase().includes(keyword.toLowerCase()) ||
            id.toLowerCase().includes(keyword.toLowerCase())
        );
        
        if (hasRegionKeyword) {
            console.log('🎯 Potential region element clicked:', text.substring(0, 50));
            
            // Try to extract region code
            const regionCode = extractRegionCode(clickedElement);
            
            if (regionCode && regionCode.length >= 2) {
                console.log('✅ Region code extracted:', regionCode);
                
                // Prevent default action
                e.preventDefault();
                e.stopPropagation();
                
                // Set the region
                setRegion(regionCode);
                
                return false;
            }
        }
    }
    
    // Setup event listeners
    function setup() {
        // Listen on document level (event delegation)
        document.addEventListener('click', handleClick, true);
        
        // Also listen on mousedown for better capture
        document.addEventListener('mousedown', handleClick, true);
        
        console.log('✅ Region handler setup complete');
        
        // Check if user has a pending region change
        setTimeout(() => {
            const pendingRegion = localStorage.getItem('userSelectedRegion');
            if (pendingRegion) {
                console.log('📍 Found pending region preference:', pendingRegion);
                // Cookie might already be set, just verify
                const currentRegion = document.cookie.match(/region=([^;]+)/);
                if (!currentRegion || currentRegion[1] !== pendingRegion) {
                    console.log('🔄 Applying pending region...');
                    setRegion(pendingRegion);
                }
            }
        }, 1000);
    }
    
    // Initialize
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
    
})();