# Java Selenium Idempotent Checkbox Helper

## 💡 Concept
Always check `element.isSelected()` before clicking a checkbox. Blindly clicking toggles the state unpredictably if the application remembers prior user preferences.
