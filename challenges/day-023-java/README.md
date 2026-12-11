# Java Selenium StaleElement Auto-Recovery

## 💡 Concept
When a SPA updates its virtual DOM between `findElement()` and `.click()`, Selenium throws `StaleElementReferenceException`. Re-querying by `By` locator inside a bounded retry loop eliminates this flakiness.
