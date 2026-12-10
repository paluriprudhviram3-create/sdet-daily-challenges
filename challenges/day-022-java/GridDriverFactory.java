package com.sdet.grid;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.edge.EdgeOptions;
import org.openqa.selenium.firefox.FirefoxOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import java.net.MalformedURLException;
import java.net.URL;

public class GridDriverFactory {

    public static WebDriver createRemoteDriver(String browser, String gridUrl) throws MalformedURLException {
        URL hubUrl = new URL(gridUrl);
        switch (browser.toLowerCase()) {
            case "firefox":
                return new RemoteWebDriver(hubUrl, new FirefoxOptions());
            case "edge":
                return new RemoteWebDriver(hubUrl, new EdgeOptions());
            case "chrome":
            default:
                ChromeOptions chromeOptions = new ChromeOptions();
                chromeOptions.addArguments("--no-sandbox", "--disable-dev-shm-usage");
                return new RemoteWebDriver(hubUrl, chromeOptions);
        }
    }
}