package com.sdet.tests;

import com.sdet.shadowdom.ShadowDomHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class ShadowDomTest {

    @Test
    public void testShadowDomExtraction() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/shadowdom");

        WebElement shadowText = ShadowDomHelper.findInsideShadowRoot(
            driver, By.cssSelector("my-paragraph"), By.cssSelector("span"));
        Assert.assertTrue(shadowText.isDisplayed());

        driver.quit();
    }
}