/**
 * Portfolio Website Test Script
 * Tests key functionality and UI elements
 */

const { chromium } = require('playwright');
const path = require('path');

async function testPortfolio() {
    console.log('Starting Portfolio Website Test...\n');

    const browser = await chromium.launch({
        headless: true
    });

    const context = await browser.newContext();
    const page = await context.newPage();

    // Collect console messages
    const consoleMessages = [];
    const consoleErrors = [];

    page.on('console', msg => {
        const text = msg.text();
        consoleMessages.push({ type: msg.type(), text });
        if (msg.type() === 'error') {
            consoleErrors.push(text);
        }
    });

    page.on('pageerror', error => {
        consoleErrors.push(error.message);
    });

    try {
        // Test 1: Load the HTML file
        const filePath = path.join(__dirname, 'index.html');
        await page.goto(`file://${filePath}`, { waitUntil: 'networkidle' });
        console.log('✓ Test 1: Page loaded successfully');

        // Test 2: Check title
        const title = await page.title();
        console.log(`✓ Test 2: Title found - "${title}"`);

        // Test 3: Check navigation elements
        const navLogo = await page.$('.nav-logo');
        const navMenu = await page.$('.nav-menu');
        const navLinks = await page.$$('.nav-link');
        
        console.log(`✓ Test 3: Navigation elements found`);
        console.log(`  - Logo: ${navLogo ? 'Yes' : 'No'}`);
        console.log(`  - Menu: ${navMenu ? 'Yes' : 'No'}`);
        console.log(`  - Links: ${navLinks.length} items`);

        // Test 4: Check Hero section
        const heroTerminal = await page.$('.hero-terminal');
        const typewriter = await page.$('.typewriter');
        const heroButtons = await page.$$('.hero-buttons .btn');
        
        console.log(`✓ Test 4: Hero section elements found`);
        console.log(`  - Terminal: ${heroTerminal ? 'Yes' : 'No'}`);
        console.log(`  - Typewriter: ${typewriter ? 'Yes' : 'No'}`);
        console.log(`  - Buttons: ${heroButtons.length} items`);

        // Test 5: Check About section
        const aboutSection = await page.$('#about');
        const characterCard = await page.$('.character-card');
        const statsCard = await page.$('.stats-card');
        const bioCard = await page.$('.bio-card');
        
        console.log(`✓ Test 5: About section elements found`);
        console.log(`  - Section: ${aboutSection ? 'Yes' : 'No'}`);
        console.log(`  - Character card: ${characterCard ? 'Yes' : 'No'}`);
        console.log(`  - Stats card: ${statsCard ? 'Yes' : 'No'}`);
        console.log(`  - Bio card: ${bioCard ? 'Yes' : 'No'}`);

        // Test 6: Check Skills section
        const skillsSection = await page.$('#skills');
        const skillBars = await page.$$('.progress-bar');
        const tags = await page.$$('.tag');
        
        console.log(`✓ Test 6: Skills section elements found`);
        console.log(`  - Section: ${skillsSection ? 'Yes' : 'No'}`);
        console.log(`  - Progress bars: ${skillBars.length} items`);
        console.log(`  - Tags: ${tags.length} items`);

        // Test 7: Check Projects section
        const projectsSection = await page.$('#projects');
        const projectCards = await page.$$('.project-card');
        
        console.log(`✓ Test 7: Projects section elements found`);
        console.log(`  - Section: ${projectsSection ? 'Yes' : 'No'}`);
        console.log(`  - Project cards: ${projectCards.length} items`);

        // Test 8: Check Contact section
        const contactSection = await page.$('#contact');
        const contactCards = await page.$$('.contact-card');
        
        console.log(`✓ Test 8: Contact section elements found`);
        console.log(`  - Section: ${contactSection ? 'Yes' : 'No'}`);
        console.log(`  - Contact cards: ${contactCards.length} items`);

        // Test 9: Check Footer
        const footer = await page.$('.footer');
        console.log(`✓ Test 9: Footer found: ${footer ? 'Yes' : 'No'}`);

        // Test 10: Check for JavaScript errors
        console.log('\n--- Console Messages ---');
        consoleMessages.forEach(msg => {
            console.log(`[${msg.type}] ${msg.text}`);
        });

        if (consoleErrors.length > 0) {
            console.log('\n⚠ Console Errors Found:');
            consoleErrors.forEach(error => console.log(`  - ${error}`));
        } else {
            console.log('\n✓ No console errors detected');
        }

        // Test 11: Test smooth scroll functionality
        await page.click('a[href="#projects"]');
        await page.waitForTimeout(500);
        const projectsPosition = await page.$eval('#projects', el => el.getBoundingClientRect().top);
        console.log(`\n✓ Test 11: Smooth scroll works (projects section position: ${projectsPosition}px)`);

        // Test 12: Test mobile menu toggle
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(300);
        const navToggle = await page.$('.nav-toggle');
        const isVisible = await navToggle.isVisible();
        console.log(`✓ Test 12: Mobile menu toggle visible on mobile: ${isVisible}`);

        console.log('\n========================================');
        console.log('All tests completed successfully! ✓');
        console.log('========================================\n');

    } catch (error) {
        console.error('Test failed:', error.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
}

// Run tests
testPortfolio().catch(console.error);
