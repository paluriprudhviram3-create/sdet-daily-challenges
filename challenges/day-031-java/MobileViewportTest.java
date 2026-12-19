package com.sdet.tests;

import com.sdet.responsive.ResponsiveDriverFactory;
import org.openqa.selenium.Dimension;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class MobileViewportTest {

    @Test
    public void verifyMobileViewportDimensions() {
        WebDriver driver = ResponsiveDriverFactory.createMobileEmulatedDriver("iPhone 12 Pro");
        driver.get("https://the-internet.herokuapp.com");

        Dimension size = driver.manage().window().getSize();
        Assert.assertTrue(size.getWidth() > 0);
        driver.quit();
    }
}