package com.sdet.tests;

import com.sdet.config.PageLoadFactory;
import org.openqa.selenium.By;
import org.openqa.selenium.PageLoadStrategy;
import org.openqa.selenium.WebDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class PageLoadStrategyTest {

    @Test
    public void verifyEagerPageLoadStrategy() {
        WebDriver driver = PageLoadFactory.createDriverWithStrategy(PageLoadStrategy.EAGER);
        driver.get("https://the-internet.herokuapp.com/login");

        Assert.assertTrue(driver.findElement(By.id("username")).isDisplayed());
        driver.quit();
    }
}