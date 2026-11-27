class HistoryPage {
    // Bottom navigation tabs
    get timerTab() { return $('~Timer'); }
    get historyTab() { return $('~History'); }
    get statsTab() { return $('~Stats'); }
    get badgesTab() { return $('~Badges'); }
    get routinesTab() { return $('~Routines'); }

    // Section headers & empty state
    get selectFilterDateLabel() { return $('android=new UiSelector().textContains("Select Filter Date")'); }
    get summaryHeaderLabel() { return $('android=new UiSelector().textContains("Summary for ")'); }
    get logsHeaderLabel() { return $('android=new UiSelector().textContains("Logs for ")'); }
    get stepsForDateLabel() { return $('android=new UiSelector().textContains("Steps for ")');}
    get emptyLogsLabel() { return $('android=new UiSelector().textContains("No workout sessions recorded")'); }

    // Native Android DatePickerDialog controls
    get dialogOkBtn() { return $('android=new UiSelector().textMatches("(?i)ok")'); }
    get dialogCancelBtn() { return $('android=new UiSelector().textMatches("(?i)cancel")'); }
    get prevMonthBtn() { return $('android=new UiSelector().descriptionContains("Previous month")'); }
    get nextMonthBtn() { return $('android=new UiSelector().descriptionContains("Next month")'); }

    async openHistoryTab() {
    const candidates = [
        $('~History'),
        $('android=new UiSelector().descriptionContains("History")'),
        $('android=new UiSelector().text("History")'),
        $('android=new UiSelector().textContains("History")')
    ];

    for (const el of candidates) {
        if (await el.isExisting()) {
            await el.click();
            return;
        }
    }

    // Fallback: tap the second tab (History) in the bottom navigation bar
    const size = await browser.getWindowSize();
    const x = Math.round(size.width * 0.30);
    const y = Math.round(size.height * 0.94);
    await browser.execute('mobile: clickGesture', { x, y });
}

    async getSelectedDateText() {
        // Usually an EditText or TextView under "Select Filter Date"
        const editField = $('android=new UiSelector().className("android.widget.EditText")');
        if (await editField.isExisting()) {
            return (await editField.getText()).trim();
        }
        const dateLabel = $('android=new UiSelector().textMatches(".*\\b202\\d\\b.*")');
        return (await dateLabel.getText()).trim();
    }

    async openDatePicker() {
        const editField = $('android=new UiSelector().className("android.widget.EditText")');
        if (await editField.isExisting()) {
            await editField.click();
            return;
        }
        const currentDate = await this.getSelectedDateText();
        await $(`android=new UiSelector().text("${currentDate}")`).click();
    }

    async selectDayInDialog(dayNumber) {
        const dayEl = $(`android=new UiSelector().text("${String(dayNumber)}")`);
        await dayEl.waitForDisplayed({ timeout: 10000 });
        await dayEl.click();
    }

    async confirmDatePicker() {
        await this.dialogOkBtn.waitForDisplayed({ timeout: 10000 });
        await this.dialogOkBtn.click();
    }

    async getSummaryMetricValue(metricTitle) {
    const upper = metricTitle.toUpperCase();
    const titleEl = $(`android=new UiSelector().text("${upper}")`);
    await titleEl.waitForExist({ timeout: 10000 });

    // Try following sibling TextView in the same card/container via XPath
    const xpathNextText = $(`//android.widget.TextView[@text="${upper}"]/following-sibling::android.widget.TextView[1]`);
    if (await xpathNextText.isExisting()) {
        return (await xpathNextText.getText()).trim();
    }

    // Fallback via UiSelector fromParent
    const fromParentEl = $(
        `android=new UiSelector().text("${upper}").fromParent(new UiSelector().className("android.widget.TextView").instance(1))`
    );
    if (await fromParentEl.isExisting()) {
        return (await fromParentEl.getText()).trim();
    }

    // Last fallback: any TextView below the label inside the same parent container
    const parentNextText = $(`//android.widget.TextView[@text="${upper}"]/..//android.widget.TextView[2]`);
    await parentNextText.waitForExist({ timeout: 10000 });
    return (await parentNextText.getText()).trim();
}
}

module.exports = new HistoryPage();