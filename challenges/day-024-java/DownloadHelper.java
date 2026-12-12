package com.sdet.helpers;

import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.support.ui.FluentWait;
import java.io.File;
import java.time.Duration;
import java.util.HashMap;
import java.util.Map;

public class DownloadHelper {

    public static ChromeOptions getOptionsWithDownloadDir(String downloadDirPath) {
        Map<String, Object> prefs = new HashMap<>();
        prefs.put("download.default_directory", downloadDirPath);
        prefs.put("download.prompt_for_download", false);
        prefs.put("safebrowsing.enabled", true);

        ChromeOptions options = new ChromeOptions();
        options.setExperimentalOption("prefs", prefs);
        return options;
    }

    public static boolean waitForFileDownload(String dirPath, String expectedFileName, int timeoutSeconds) {
        File targetFile = new File(dirPath, expectedFileName);
        return new FluentWait<>(targetFile)
                .withTimeout(Duration.ofSeconds(timeoutSeconds))
                .pollingEvery(Duration.ofMillis(500))
                .until(file -> file.exists() && file.length() > 0);
    }
}