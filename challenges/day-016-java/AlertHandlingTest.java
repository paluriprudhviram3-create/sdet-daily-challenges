package com.sdet.tests;

import com.sdet.helpers.AlertHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.AfterMethod;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.Test;

public class AlertHandlingTest {
    private WebDriver driver;
    private AlertHelper alertHelper;

    @BeforeMethod
    public void setUp() {
        WebDriverManager.chromedriver().setup();
        driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/javascript_alerts");
        alertHelper = new AlertHelper(driver, 10);
    }

    @Test
    public void verifyJsPromptDialog() {
        driver.findElement(By.xpath("//button[text()='Click for JS Prompt']")).click();
        alertHelper.sendTextToPromptAndAccept("SDET Automation");
        String result = driver.findElement(By.id("result")).getText();
        Assert.assertEquals(result, "You entered: SDET Automation");
    }

    @AfterMethod
    public void tearDown() {
        if (driver != null) driver.quit();
    }
}