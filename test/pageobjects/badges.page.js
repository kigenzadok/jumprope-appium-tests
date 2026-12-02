class BadgesPage {
    // Bottom navigation tabs
    get timerTab() { return $('~Timer'); }
    get historyTab() { return $('~History'); }
    get statsTab() { return $('~Stats'); }
    get badgesTab() { return $('~Badges'); }
    get routinesTab() { return $('~Routines'); }

    async openBadgesTab() {
        const candidates = [
            this.badgesTab,
            $('android=new UiSelector().descriptionContains("Badges")'),
            $('android=new UiSelector().text("Badges")'),
            $('android=new UiSelector().textContains("Badges")')
        ];

        for (const el of candidates) {
            if (await el.isExisting()) {
                await el.click();
                return;
            }
        }

        // Fallback: fourth tab (Badges) in the bottom navigation bar
        const size = await browser.getWindowSize();
        const x = Math.round(size.width * 0.70);
        const y = Math.round(size.height * 0.94);
        await browser.execute('mobile: clickGesture', { x, y });
    }

    async scrollOnce(direction = 'down') {
        const size = await browser.getWindowSize();
        await browser.execute('mobile: scrollGesture', {
            left: Math.round(size.width * 0.1),
            top: Math.round(size.height * 0.2),
            width: Math.round(size.width * 0.8),
            height: Math.round(size.height * 0.6),
            direction,
            percent: 0.5
        });
    }

    async ensureOnBadgesTop() {
        for (let i = 0; i < 6; i++) {
            await this.scrollOnce('up');
        }
    }

    async getAllVisibleTexts() {
        const views = await $$('android.widget.TextView');
        const texts = [];
        for (const view of views) {
            const raw = (await view.getText()).trim();
            if (raw.length > 0) {
                texts.push(raw);
            }
        }
        return texts;
    }

    async findByTextContains(fragment, maxScrolls = 8) {
        const selector = `android=new UiSelector().textContains("${fragment}")`;
        for (const direction of ['down', 'up']) {
            for (let i = 0; i <= maxScrolls; i++) {
                const el = $(selector);
                if (await el.isExisting()) {
                    return el;
                }
                if (i < maxScrolls) {
                    await this.scrollOnce(direction);
                }
            }
        }
        return $(selector);
    }
}

module.exports = new BadgesPage();