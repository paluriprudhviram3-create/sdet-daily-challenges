# Java Selenium Cross-Platform Keyboard Chaining

## 💡 Concept
Testing on both macOS developer laptops and Linux CI runners requires adapting between `Keys.COMMAND` and `Keys.CONTROL`. Detecting `os.name` dynamically keeps shortcut tests portable.
