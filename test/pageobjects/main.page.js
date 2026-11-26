const MainPageScrollViewId = 'com.companyname.jumpropeapp:id/MainPageScrollView';

class MainPage {
    // Daily stats
    get dailyStepsLabel() { return $('id:DailyStepsTextLabel'); }
    get accumulativeStepsLabel() { return $('id:AccumulativeStepsLabel'); }
    get dailyStepGoalLabel() { return $('id:DailyStepGoalLabel'); }
    get dailyStepCaloriesLabel() { return $('id:DailyStepCaloriesLabel'); }
    get dailyDistanceLabel() { return $('id:DailyDistanceLabel'); }
    get dailyGoalProgressLabel() { return $('id:DailyGoalProgressLabel'); }

    // Presets
    get presetBeginnerBtn() { return $('id:PresetBeginnerBtn'); }
    get presetHiitBtn() { return $('id:PresetHiitBtn'); }
    get presetEnduranceBtn() { return $('id:PresetEnduranceBtn'); }

    // Timer & live HUD
    get statusTextLabel() { return $('id:StatusTextLabel'); }
    get timerTextLabel() { return $('id:TimerTextLabel'); }
    get currentSetTextLabel() { return $('id:CurrentSetTextLabel'); }
    get liveJumpsLabel() { return $('id:LiveJumpsLabel'); }
    get liveCaloriesLabel() { return $('id:LiveCaloriesLabel'); }

    // Configuration & action buttons
    get jumpSecsEntry() { return $('id:JumpSecsEntry'); }
    get restSecsEntry() { return $('id:RestSecsEntry'); }
    get totalSetsEntry() { return $('id:TotalSetsEntry'); }
    get rpmEntry() { return $('id:RpmEntry'); }
    get startStopBtn() { return $('id:StartStopWorkoutBtn'); }
    get resetBtn() { return $('id:ResetWorkoutBtn'); }

    // Summary modal
    get summaryModalOverlay() { return $('id:SummaryModalOverlay'); }
    get summaryTitleLabel() { return $('id:SummaryTitleLabel'); }
    get summaryJumpsLabel() { return $('id:SummaryJumpsLabel'); }
    get summarySetsLabel() { return $('id:SummarySetsLabel'); }
    get summaryDurationLabel() { return $('id:SummaryDurationLabel'); }
    get summaryCaloriesLabel() { return $('id:SummaryCaloriesLabel'); }
    get closeSummaryBtn() { return $('id:CloseSummaryBtn'); }

    async closeSummaryIfVisible() {
    if (await this.summaryModalOverlay.isExisting() && await this.summaryModalOverlay.isDisplayed()) {
        await this.closeSummaryBtn.waitForDisplayed({ timeout: 10000 });
        await this.closeSummaryBtn.click();
        await this.summaryModalOverlay.waitForDisplayed({ reverse: true, timeout: 10000 });
    }
}
    async scrollOnce(direction = 'down', percent = 0.5) {
    const scrollView = $('id:MainPageScrollView');
    const exists = await scrollView.isExisting();
    await browser.execute('mobile: scrollGesture', {
        ...(exists ? { elementId: await scrollView.elementId } : {
            left: 100,
            top: 300,
            width: 880,
            height: 1400
        }),
        direction,
        percent
    });
    }

async scrollToTop() {
    for (let i = 0; i < 3; i++) {
        await this.scrollOnce('up', 0.5);
    }
}

async scrollToBottom() {
    for (let i = 0; i < 3; i++) {
        await this.scrollOnce('down', 0.5);
    }
}

async scrollToElement(el) {
    if (await el.isExisting() && await el.isDisplayed()) {
        return;
    }
    // Try scrolling down first, then up if not found
    for (let i = 0; i < 4; i++) {
        if (await el.isExisting() && await el.isDisplayed()) {
            return;
        }
        await this.scrollOnce('down', 0.5);
    }
    for (let i = 0; i < 4; i++) {
        if (await el.isExisting() && await el.isDisplayed()) {
            return;
        }
        await this.scrollOnce('up', 0.5);
    }
}
async selectPreset(presetName) {
    const btnMap = {
        beginner: this.presetBeginnerBtn,
        hiit: this.presetHiitBtn,
        endurance: this.presetEnduranceBtn
    };
    const btn = btnMap[presetName.toLowerCase()];
    await this.scrollToElement(btn);
    await btn.waitForDisplayed({ timeout: 10000 });
    await btn.click();
}

async toggleStartStop() {
    await this.scrollToElement(this.startStopBtn);
    await this.startStopBtn.waitForDisplayed({ timeout: 10000 });
    await this.startStopBtn.click();
}

async resetWorkout() {
    await this.scrollToElement(this.resetBtn);
    await this.resetBtn.waitForDisplayed({ timeout: 10000 });
    await this.resetBtn.click();
}
}

module.exports = new MainPage();