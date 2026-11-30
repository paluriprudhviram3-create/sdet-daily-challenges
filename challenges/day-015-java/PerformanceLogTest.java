package com.sdet.tests;

import com.sdet.performance.HeadlessFactory;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class PerformanceLogTest {

    @Test
    public void testHeadlessMetrics() {
        ChromeDriver driver = HeadlessFactory.createHeadlessPerformanceDriver();
        driver.get("https://the-internet.herokuapp.com");
        HeadlessFactory.printPerformanceLogs(driver);
        Assert.assertTrue(driver.getTitle().contains("The Internet"));
        driver.quit();
    }
}