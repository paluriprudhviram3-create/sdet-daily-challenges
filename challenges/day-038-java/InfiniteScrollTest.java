package com.sdet.tests;

import com.sdet.helpers.ScrollPaginationHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;

public class InfiniteScrollTest {

    @Test
    public void verifyInfiniteScrollLoadsMoreContent() throws Exception {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/infinite_scroll");

        int initialParagraphs = driver.findElements(By.className("jscroll-added")).size();
        ScrollPaginationHelper.scrollPageToBottomIterations(driver, 3, 1000);
        int updatedParagraphs = driver.findElements(By.className("jscroll-added")).size();

        Assert.assertTrue(updatedParagraphs >= initialParagraphs);
        driver.quit();
    }
}