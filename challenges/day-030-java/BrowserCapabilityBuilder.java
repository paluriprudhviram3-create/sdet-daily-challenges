package com.sdet.config;

import org.openqa.selenium.chrome.ChromeOptions;
import java.util.Collections;

public class BrowserCapabilityBuilder {

    public static ChromeOptions buildHardenedChromeOptions(boolean headless) {
        ChromeOptions options = new ChromeOptions();
        options.setAcceptInsecureCerts(true);
        options.addArguments("--disable-notifications", "--disable-popup-blocking", "--ignore-certificate-errors");
        options.setExperimentalOption("excludeSwitches", Collections.singletonList("enable-automation"));
        if (headless) {
            options.addArguments("--headless=new", "--window-size=1920,1080");
        }
        return options;
    }
}