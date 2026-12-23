# Java Selenium PageLoadStrategy Tuning

## 💡 Concept
Default `PageLoadStrategy.NORMAL` blocks `driver.get()` until every stylesheet, image, and analytics pixel completes. Switching to `PageLoadStrategy.EAGER` returns control as soon as the DOM is parsed (`DOMContentLoaded`).
