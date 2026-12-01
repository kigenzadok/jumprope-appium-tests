class StatsPage {
    // Bottom navigation tabs
    get timerTab() { return $('~Timer'); }
    get historyTab() { return $('~History'); }
    get statsTab() { return $('~Stats'); }
    get badgesTab() { return $('~Badges'); }
    get routinesTab() { return $('~Routines'); }

    // Daily Jump Goal card
    get goalPercentLabel() { return $('id:GoalPercentLabel'); }
    get goalProgressBar() { return $('id:GoalProgressBar'); }
    get goalProgressTextLabel() { return $('id:GoalProgressTextLabel'); }

    // Personal Bests card
    get prMostJumpsLabel() { return $('id:PrMostJumpsLabel'); }
    get mostStepsLabel() { return $('id:MostStepsLabel'); }
    get prMostSetsLabel() { return $('id:PrMostSetsLabel'); }
    get prStreakLabel() { return $('id:PrStreakLabel'); }

    // Weekly charts
    get jumpsChartGraphicsView() { return $('id:JumpsChartGraphicsView'); }
    get stepsChartGraphicsView() { return $('id:StepsChartGraphicsView'); }

    // User Profile view & edit controls
    get displayPageNameLabel() { return $('id:DisplayPageNameLabel'); }
    get editProfileButton() { return $('id:EditProfileButton'); }
    get displayWeightLabel() { return $('id:DisplayWeightLabel'); }
    get displayHeightLabel() { return $('id:DisplayHeightLabel'); }
    get displayGoalLabel() { return $('id:DisplayGoalLabel'); }
    get nameEntry() { return $('id:NameEntry'); }
    get weightEntry() { return $('id:WeightEntry'); }
    get heightEntry() { return $('id:HeightEntry'); }
    get goalEntry() { return $('id:GoalEntry'); }
    get hapticsSwitch() { return $('id:HapticsSwitch'); }
    get cancelOrDeleteButton() { return $('id:CancelOrDeleteButton'); }
    get saveProfileButton() { return $('android=new UiSelector().text("Save")'); }

    // Lifetime Overview card & action buttons
    get allTimeJumpsLabel() { return $('id:AllTimeJumpsLabel'); }
    get lifetimeStepsLabel() { return $('id:LifetimeStepsLabel'); }
    get totalCaloriesLabel() { return $('id:TotalCaloriesLabel'); }
    get totalWorkoutsLabel() { return $('id:TotalWorkoutsLabel'); }
    get avgJumpsLabel() { return $('id:AvgJumpsLabel'); }
    get exportCsvButton() { return $('android=new UiSelector().text("Export CSV")'); }
    get resetStatsButton() { return $('android=new UiSelector().text("Reset Stats")'); }
    get viewLogsButton() { return $('android=new UiSelector().text("View Logs")'); }

    get dailyJumpGoalHeader() { return $('android=new UiSelector().textContains("Daily Jump Goal")'); }
    get personalBestsHeader() { return $('android=new UiSelector().textContains("Personal Bests")'); }
    get lifetimeOverviewHeader() { return $('android=new UiSelector().textContains("Lifetime Overview")'); }
    get goalPercentLabel() {
    return $('id:GoalPercentLabel');
    }

    async getGoalPercentElement() {
    if (await this.goalPercentLabel.isExisting()) {
        return this.goalPercentLabel;
    }
    return $('android=new UiSelector().textMatches(".*%.*")');
    }

    async openStatsTab() {
    const candidates = [
        this.statsTab,
        $('android=new UiSelector().descriptionContains("Stats")'),
        $('android=new UiSelector().text("Stats")'),
        $('android=new UiSelector().textContains("Stats")')
    ];

    for (const el of candidates) {
        if (await el.isExisting()) {
            await el.click();
            return;
        }
    }

    const size = await browser.getWindowSize();
    const x = Math.round(size.width * 0.50);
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

    async scrollToElement(element, maxScrolls = 8) {
        for (let i = 0; i <= maxScrolls; i++) {
            if (await element.isExisting() && await element.isDisplayed()) {
                return;
            }
            if (i < maxScrolls) {
                await this.scrollOnce('down');
            }
        }
    }

    async scrollToTop(maxScrolls = 6) {
        for (let i = 0; i < maxScrolls; i++) {
            await this.scrollOnce('up');
        }
    }

    async ensureOnStatsTop() {
    const header = this.dailyJumpGoalHeader;
    if (await header.isExisting() && await header.isDisplayed()) {
        return;
    }

    // Scroll back up if already on StatsPage at a lower scroll offset
    for (let i = 0; i < 10; i++) {
        await this.scrollOnce('up');
        if (await header.isExisting() && await header.isDisplayed()) {
            return;
        }
    }

    // Fallback: switch to Timer tab and re-open Stats tab
    if (await this.timerTab.isExisting()) {
        await this.timerTab.click();
        await browser.pause(400);
    }
    await this.openStatsTab();
    }

    async editProfile({ name, weight, height, goal }) {
        await this.scrollToElement(this.editProfileButton);
        await this.editProfileButton.click();

        if (name !== undefined) {
            await this.scrollToElement(this.nameEntry);
            await this.nameEntry.click();
            await this.nameEntry.setValue(String(name));
        }
        if (weight !== undefined) {
            await this.scrollToElement(this.weightEntry);
            await this.weightEntry.click();
            await this.weightEntry.setValue(String(weight));
        }
        if (height !== undefined) {
            await this.scrollToElement(this.heightEntry);
            await this.heightEntry.click();
            await this.heightEntry.setValue(String(height));
        }
        if (goal !== undefined) {
            await this.scrollToElement(this.goalEntry);
            await this.goalEntry.click();
            await this.goalEntry.setValue(String(goal));
        }

        await browser.hideKeyboard().catch(() => {});
        await this.scrollToElement(this.saveProfileButton);
        await this.saveProfileButton.click();
    }
    
    async scrollToSection(textFragment, maxScrolls = 12) {
    const selector = `android=new UiSelector().textContains("${textFragment}")`;
    for (let i = 0; i <= maxScrolls; i++) {
        const el = $(selector);
        if (await el.isExisting() && await el.isDisplayed()) {
            return el;
        }
        if (i < maxScrolls) {
            await this.scrollOnce('down');
        }
    }
    return $(selector);
    }

    async getLifetimeMetricValue(labelText, fallbackIdElement) {
    if (fallbackIdElement && await fallbackIdElement.isExisting()) {
        return (await fallbackIdElement.getText()).trim();
    }
    const upper = labelText.toUpperCase();
    const nextText = $(`//android.widget.TextView[@text="${upper}"]/following-sibling::android.widget.TextView[1]`);
    if (await nextText.isExisting()) {
        return (await nextText.getText()).trim();
    }
    const parentNext = $(`//android.widget.TextView[@text="${upper}"]/..//android.widget.TextView[2]`);
    await parentNext.waitForExist({ timeout: 10000 });
    return (await parentNext.getText()).trim();
    }
    async scrollToProfileSection() {
    await this.scrollToSection('User Profile', 10);
}

async findLabelScrolling(primaryFragment, fallbackFragment, maxScrolls = 8) {
    const primarySel = `android=new UiSelector().textContains("${primaryFragment}")`;
    const fallbackSel = `android=new UiSelector().textContains("${fallbackFragment}")`;

    for (const direction of ['down', 'up']) {
        for (let i = 0; i <= maxScrolls; i++) {
            const pEl = $(primarySel);
            if (await pEl.isExisting()) {
                return pEl;
            }
            const fEl = $(fallbackSel);
            if (await fEl.isExisting()) {
                return fEl;
            }
            if (i < maxScrolls) {
                await this.scrollOnce(direction);
            }
        }
    }
    return $(primarySel);
}

async getProfileLabelText(idElement, prefixText, fallbackUnit) {
    if (idElement && await idElement.isExisting()) {
        return (await idElement.getText()).trim();
    }
    const el = await this.findLabelScrolling(prefixText, fallbackUnit, 8);
    await el.waitForExist({ timeout: 10000 });
    return (await el.getText()).trim();
}

async getProfileLabels() {
    await this.scrollToProfileSection();
    const weight = await this.getProfileLabelText(this.displayWeightLabel, 'Weight:', 'kg');
    const height = await this.getProfileLabelText(this.displayHeightLabel, 'Height:', 'cm');
    const goal = await this.getProfileLabelText(this.displayGoalLabel, 'Daily Goal:', 'jumps');
    return { weight, height, goal };
}

async clickEditProfileButton() {
    if (await this.editProfileButton.isExisting()) {
        await this.editProfileButton.click();
        return;
    }

    const editByText = $('android=new UiSelector().text("Edit")');
    for (const direction of ['up', 'down']) {
        for (let i = 0; i <= 8; i++) {
            if (await editByText.isExisting() && await editByText.isDisplayed()) {
                await editByText.click();
                return;
            }
            if (i < 8) {
                await this.scrollOnce(direction);
            }
        }
    }

    const editContains = $('android=new UiSelector().textContains("Edit")');
    await editContains.waitForExist({ timeout: 10000 });
    await editContains.click();
}

}

module.exports = new StatsPage();