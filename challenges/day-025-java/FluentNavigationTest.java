package com.sdet.tests;

import com.sdet.pages.BasePage;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class FluentNavigationTest {

    static class HomePage extends BasePage {
        private final By heading = By.tagName("h1");
        HomePage(WebDriver driver) { super(driver); }
        String getHeading() { return getText(heading); }
    }

    @Test
    public void verifyBasePageAbstraction() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com");

        HomePage home = new HomePage(driver);
        Assert.assertEquals(home.getHeading(), "Welcome to the-internet");
        driver.quit();
    }
}