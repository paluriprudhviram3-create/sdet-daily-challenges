package com.sdet.tests;

import com.sdet.helpers.DropdownHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.List;

public class DropdownTest {

    @Test
    public void verifySelectDropdownOptions() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/dropdown");

        WebElement dropdown = driver.findElement(By.id("dropdown"));
        List<String> options = DropdownHelper.getAllDropdownOptions(dropdown);
        Assert.assertTrue(options.contains("Option 1"));

        DropdownHelper.selectByVisibleText(dropdown, "Option 2");
        Assert.assertEquals(DropdownHelper.getSelectedOptionText(dropdown), "Option 2");
        driver.quit();
    }
}