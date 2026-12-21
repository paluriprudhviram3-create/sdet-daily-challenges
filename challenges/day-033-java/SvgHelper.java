package com.sdet.helpers;

import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.interactions.Actions;
import java.util.List;

public class SvgHelper {

    public static List<WebElement> findSvgElementsByTag(WebDriver driver, String svgChildTag) {
        // Standard //svg breaks because SVG uses XML namespace; use *[local-name()='svg']
        String xpath = String.format("//*[local-name()='svg']//*[local-name()='%s']", svgChildTag);
        return driver.findElements(By.xpath(xpath));
    }

    public static void hoverAndClickSvgNode(WebDriver driver, WebElement svgNode) {
        new Actions(driver).moveToElement(svgNode).click().perform();
    }
}