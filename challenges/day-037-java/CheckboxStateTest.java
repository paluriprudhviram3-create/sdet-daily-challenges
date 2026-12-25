package com.sdet.tests;

import com.sdet.helpers.CheckboxHelper;
import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.chrome.ChromeDriver;
import org.testng.Assert;
import org.testng.annotations.Test;
import java.util.List;

public class CheckboxStateTest {

    @Test
    public void verifyIdempotentCheckboxSelection() {
        WebDriverManager.chromedriver().setup();
        WebDriver driver = new ChromeDriver();
        driver.get("https://the-internet.herokuapp.com/checkboxes");

        List<WebElement> checkboxes = driver.findElements(By.cssSelector("#checkboxes input"));
        CheckboxHelper.setCheckboxState(checkboxes.get(0), true);
        CheckboxHelper.setCheckboxState(checkboxes.get(1), false);

        Assert.assertTrue(checkboxes.get(0).isSelected());
        Assert.assertFalse(checkboxes.get(1).isSelected());
        driver.quit();
    }
}