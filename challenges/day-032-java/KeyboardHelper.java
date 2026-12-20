package com.sdet.helpers;

import org.openqa.selenium.Keys;
import org.openqa.selenium.Platform;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;

public class KeyboardHelper {

    public static Keys getPlatformModifierKey() {
        String os = System.getProperty("os.name").toLowerCase();
        return os.contains("mac") ? Keys.COMMAND : Keys.CONTROL;
    }

    public static void selectAllAndReplace(WebDriver driver, WebElement input, String newText) {
        Keys modifier = getPlatformModifierKey();
        new Actions(driver)
                .click(input)
                .keyDown(modifier).sendKeys("a").keyUp(modifier)
                .sendKeys(Keys.BACK_SPACE)
                .sendKeys(newText)
                .perform();
    }
}