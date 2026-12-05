# Java Selenium JavaScript Alert & Prompt Handling

## 💡 Concept
Native browser alert dialogs block DOM interaction until handled. Always wait using `ExpectedConditions.alertIsPresent()` before calling `driver.switchTo().alert()` to prevent `NoAlertPresentException`.
