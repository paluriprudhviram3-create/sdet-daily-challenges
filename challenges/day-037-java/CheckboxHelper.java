package com.sdet.helpers;

import org.openqa.selenium.WebElement;

public class CheckboxHelper {

    public static void setCheckboxState(WebElement checkbox, boolean shouldBeChecked) {
        boolean isCurrentlyChecked = checkbox.isSelected();
        if (isCurrentlyChecked != shouldBeChecked) {
            checkbox.click();
        }
    }
}