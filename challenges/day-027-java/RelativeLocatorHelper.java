package com.sdet.locators;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.locators.RelativeLocator;

public class RelativeLocatorHelper {

    public static WebElement findInputBelowLabel(WebDriver driver, By labelLocator) {
        return driver.findElement(RelativeLocator.with(By.tagName("input")).below(labelLocator));
    }

    public static WebElement findButtonToRightOf(WebDriver driver, By referenceLocator) {
        return driver.findElement(RelativeLocator.with(By.tagName("button")).toRightOf(referenceLocator));
    }
}