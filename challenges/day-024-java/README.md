# Java Selenium Automated File Download Verification

## 💡 Concept
Never verify downloads with `Thread.sleep()`. Point `download.default_directory` to a temporary test directory and poll the filesystem until the completed file appears with non-zero bytes.
