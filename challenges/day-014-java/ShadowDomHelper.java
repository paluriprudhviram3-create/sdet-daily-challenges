package com.sdet.shadowdom;

import org.openqa.selenium.By;
import org.openqa.selenium.SearchContext;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;

public class ShadowDomHelper {

    public static SearchContext getShadowRootElement(WebDriver driver, By hostLocator) {
        WebElement host = driver.findElement(hostLocator);
        return host.getShadowRoot();
    }

    public static WebElement findInsideShadowRoot(WebDriver driver, By hostLocator, By innerLocator) {
        SearchContext shadowRoot = getShadowRootElement(driver, hostLocator);
        return shadowRoot.findElement(innerLocator);
    }
}